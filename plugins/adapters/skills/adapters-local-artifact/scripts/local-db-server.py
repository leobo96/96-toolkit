#!/usr/bin/env python3
"""Local database for a local artifact page: serves the artifacts folder and keeps documents as JSON files.

  local-db-server.py --root <Artifacts folder> [--port N]

Pages are served at http://127.0.0.1:<port>/<slug>/index.html. Documents live in
<root>/<slug>/db/<collection>/<id>.json; the same files are what a session reads.
  GET    /<slug>/_db/<collection>        -> {"docs": [{"id", "data", "updatedAt"}, ...]}
  GET    /<slug>/_db/<collection>/<id>   -> {"exists": bool, "data": {...}, "updatedAt": "..."}
  PUT    /<slug>/_db/<collection>/<id>   body: a JSON object  -> {"ok": true}
  DELETE /<slug>/_db/<collection>/<id>   -> {"ok": true}
Writes and reads of /_db need the header `X-Local-Db: 1` (it forces a CORS preflight, which this server
never answers, so another website cannot write). The server binds 127.0.0.1 only and refuses any other
Host header (DNS rebinding). Prints the base URL on its first line, then runs until killed.
"""
import argparse
import json
import os
import re
import sys
import tempfile
import time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

NAME = re.compile(r"^[A-Za-z0-9_][A-Za-z0-9_.-]{0,127}$")
MAX_BODY = 64 * 1024


class Handler(SimpleHTTPRequestHandler):
    root = "."
    host_ok = ()

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=self.root, **kwargs)

    def log_message(self, *args):
        pass

    def _send(self, code, payload):
        body = json.dumps(payload, ensure_ascii=False).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _host_allowed(self):
        return self.headers.get("Host", "") in self.host_ok

    def _db_target(self):
        """(slug, collection, id|None) for a /_db path, or None."""
        parts = self.path.split("?", 1)[0].strip("/").split("/")
        if len(parts) < 3 or parts[1] != "_db" or len(parts) > 4:
            return None
        slug, collection = parts[0], parts[2]
        doc_id = parts[3] if len(parts) == 4 else None
        if not all(NAME.match(x) for x in (slug, collection) + ((doc_id,) if doc_id else ())):
            return None
        return slug, collection, doc_id

    def _doc_path(self, slug, collection, doc_id):
        return os.path.join(self.root, slug, "db", collection, doc_id + ".json")

    def _guard(self):
        if not self._host_allowed():
            self._send(403, {"error": "host not allowed"})
            return False
        return True

    def _is_db(self):
        return "/_db" in self.path.split("?", 1)[0]

    def do_GET(self):
        if not self._guard():
            return
        if not self._is_db():
            return super().do_GET()
        if self.headers.get("X-Local-Db") != "1":
            return self._send(403, {"error": "missing X-Local-Db header"})
        target = self._db_target()
        if not target:
            return self._send(400, {"error": "bad path"})
        slug, collection, doc_id = target
        if doc_id:
            path = self._doc_path(slug, collection, doc_id)
            if not os.path.isfile(path):
                return self._send(200, {"exists": False})
            with open(path) as handle:
                data = json.load(handle)
            return self._send(200, {"exists": True, "data": data, "updatedAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime(os.path.getmtime(path)))})
        folder = os.path.join(self.root, slug, "db", collection)
        docs = []
        if os.path.isdir(folder):
            for name in sorted(os.listdir(folder)):
                if name.endswith(".json") and NAME.match(name[:-5]):
                    path = os.path.join(folder, name)
                    with open(path) as handle:
                        docs.append({"id": name[:-5], "data": json.load(handle), "updatedAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime(os.path.getmtime(path)))})
        return self._send(200, {"docs": docs})

    def do_HEAD(self):
        if not self._guard() or self._is_db():
            return self._send(405, {"error": "no HEAD"})
        return super().do_HEAD()

    def do_PUT(self):
        if not self._guard():
            return
        if self.headers.get("X-Local-Db") != "1":
            return self._send(403, {"error": "missing X-Local-Db header"})
        target = self._db_target()
        if not target or not target[2]:
            return self._send(400, {"error": "bad path"})
        length = int(self.headers.get("Content-Length") or 0)
        if length <= 0 or length > MAX_BODY:
            return self._send(413, {"error": "body must be 1 byte to 64 KiB"})
        try:
            data = json.loads(self.rfile.read(length))
        except ValueError:
            return self._send(400, {"error": "body is not JSON"})
        if not isinstance(data, dict):
            return self._send(400, {"error": "body must be a JSON object"})
        slug, collection, doc_id = target
        if not os.path.isdir(os.path.join(self.root, slug)):
            return self._send(404, {"error": "unknown artifact folder"})
        path = self._doc_path(slug, collection, doc_id)
        os.makedirs(os.path.dirname(path), exist_ok=True)
        handle, temp = tempfile.mkstemp(dir=os.path.dirname(path), suffix=".tmp")
        with os.fdopen(handle, "w") as stream:
            json.dump(data, stream, ensure_ascii=False, indent=2)
        os.replace(temp, path)
        return self._send(200, {"ok": True})

    def do_DELETE(self):
        if not self._guard():
            return
        if self.headers.get("X-Local-Db") != "1":
            return self._send(403, {"error": "missing X-Local-Db header"})
        target = self._db_target()
        if not target or not target[2]:
            return self._send(400, {"error": "bad path"})
        path = self._doc_path(*target)
        if os.path.isfile(path):
            os.remove(path)
        return self._send(200, {"ok": True})

    def do_OPTIONS(self):
        return self._send(405, {"error": "no CORS"})

    def do_POST(self):
        return self._send(405, {"error": "use PUT"})


def main():
    parser = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    parser.add_argument("--root", required=True, help="the Artifacts folder")
    parser.add_argument("--port", type=int, default=0, help="0 picks a free port")
    args = parser.parse_args()
    root = os.path.realpath(args.root)
    if not os.path.isdir(root):
        sys.exit(f"no such folder: {root}")
    Handler.root = root
    server = ThreadingHTTPServer(("127.0.0.1", args.port), Handler)
    port = server.server_address[1]
    Handler.host_ok = (f"127.0.0.1:{port}", f"localhost:{port}")
    print(f"http://127.0.0.1:{port}/", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
