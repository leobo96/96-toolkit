# security

## security

# security (1.0.0)

Security verification skills: pre-launch security sweep, independent security sign-off gate before shipping.

Source: `./plugins/security`

## Skills (2)

- [`security-agent-soul`](skills/security-agent-soul.md) — Use when a security-relevant change needs a pre-launch sweep or sign-off
- [`sign-off-securing`](skills/sign-off-securing.md) — Use when asked to sign off a PR or release for security before shipping to prod: independent verification that ownership, data, headers and dependency risks of the change were checked. Advisory gate that runs after QA sign-off.

## Agents (1)

- [`security`](agents/security.md) — Security agent: independent security sweep and the security sign-off gate for a security-relevant change (auth, ownership, personal data, headers, integrations, dependencies). Verifies; never writes product code and never signs off its own changes.


---

## Plugin: `security`

**2 skill(s):**

- [`security-agent-soul`](skills/security-agent-soul.md)
- [`sign-off-securing`](skills/sign-off-securing.md)
