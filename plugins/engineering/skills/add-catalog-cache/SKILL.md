---
name: add-catalog-cache
description: Use when adding or changing a cache for backend reads (a catalog, rates, a directory, a slow shared lookup), or when asked to speed up a route "with a cache". Redis through the repo's cache wrapper, never a hand-written in-memory cache, and a request in the API collection that invalidates it.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: serverless-backend
      reason: Redis client wiring, routes and DI follow the backend glue rules
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---

# Add a cache

A cache is shared data with a lifetime. Adding one is three pieces, always in the same change: the cache, its way to be emptied, and the test that proves the source still works without it.

## Rules
- **Redis, not code.** Shared read-mostly data is cached in the repo's Redis through its cache wrapper. No `Map` with a TTL, no module-level memo that outlives a request, no per-container copy: they diverge between containers, cannot be purged, and have shipped stale data (stale after a write, an error cached for the container's life, a key built from the resolved id instead of the requested one). A per-request memo is fine; it dies with the request.
- **No wrapper yet means building the wrapper once**, in the shared SDK package, not a cache inside the feature.
- **In the catalog the cache is the baseline, not an option.** The cache is a required dependency of the catalog's implementation; there is no uncached variant, no optional flag and no "cached" in the catalog's names or comments. Tests get an in-memory cache from a shared test helper.
- **The key carries the environment** (`{stage}:{area}:{catalog}:v{schemaVersion}:g{generation}:{id}`) whenever the Redis is shared between stages. `{id}` is the id the caller asked for, never the one the source resolved it to.
- **Invalidate by generation, not by delete.** One counter per catalog; invalidation increments it. Aliases need no key scan, and a reader that loaded before the bump writes into a dead generation, so no stale write-back. The counter's lifetime is longer than any value's.
- **Bump `schemaVersion` when the cached shape changes.** Parse what comes back from Redis; a value of the wrong shape is a miss, never a crash.
- **Redis never holds a request up.** No retries, a short timeout (about 150 ms), then load from the source exactly as before the cache. Redis down, slow or returning rubbish is a logged warning, not an error for the user.
- **Never cache an error.** Only successful loads are written. An explicit "not found" from the source may be cached with a short TTL.
- **A safety TTL on every value** (a day for data that changes daily), so a missed invalidation costs at most that.
- **Say honestly what the cache does not change**: a cold read still moves the full payload, so a size or latency alert on the source call can still fire on the first read. Shrinking the payload at the source is separate work.

## The invalidation request (required)
Every cached catalog ships with a way for a person to empty it, in the same PR:
1. **A route** behind the internal-staff guard that increments the catalog's generation. The catalog name comes from an allow-list (an enum of the cached catalogs), never from free text; one audit log line with the actor, the catalog and the new generation.
2. **A request in the API collection** (Bruno in Plannix), one per catalog, tagged like the other internal requests, with a test that asserts status 200, the catalog name and a numeric generation, and a `docs` block saying when to run it (after a reconcile, a bulk import, a manual data fix) and what it touches (this catalog, this stage only).
3. **The allow-list and the collection stay in step**: adding a catalog to the cache means adding its name to the route's enum and its request to the collection. A review of a cache PR without that request is a finding.
4. **Event-driven invalidation is an addition, not a replacement**: when the source can announce a change, it calls the same increment. The manual request stays for the day an event is missed.

## Tests
- A second read is served by Redis, the loader runs once.
- Two stages sharing one Redis never read each other's values.
- After invalidation the loader runs again and the old value is unreachable.
- Redis failing on read or write returns the loaded value and logs a warning.
- A cached value of the wrong shape is a miss; an error from the loader is not cached.
- A change to the cached shape bumps `schemaVersion`.

## Report
The cache and its key, the TTL, the invalidation route and the collection request (file path), the tests, and one line on what the cache does not change.
