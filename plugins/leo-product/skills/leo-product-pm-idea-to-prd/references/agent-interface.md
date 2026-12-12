# The agent interface: what the user's own agent can call

Applies to any feature with an AI surface. The premise: the user already has an
agent that holds their context, and will not adopt a new chatbot per product.
An embedded assistant sees one page; the user's agent knows the rest, so a
chat-only feature makes the user copy data between the two by hand. Spec the
callable surface first; a chat panel, if any, comes after and on top of it.

## The standing decision card

Every AI feature gets this card in the decisions tab, open until decided.
Skipping it is a visible choice, never an omission.

- **Question:** what can the user's own agent call, instead of (or under) an
  in-app assistant?
- **Options:** the surfaces below, plus "in-app agent only" with its
  justification written out.
- **`now`:** what is callable today (existing API, exports, integrations), with
  the file or endpoint that proves it.
- **Decided when:** surface, auth scopes, and write behaviour below are all
  named, or the in-app-only justification is accepted by the card's owner.

## Surfaces to consider, in this order

1. **Authenticated API** the user's agent can call with the user's own
   credentials or a scoped token. The default answer; most products already
   have most of it.
2. **MCP server** wrapping that API, when the target users' agents speak MCP.
   A wrapper, not a second implementation: same operations, same scopes.
3. **CLI** where the users are technical and already in a terminal; it doubles
   as the testable, scriptable form of the same operations.
4. **WebMCP** (experimental, verify its current state before relying on it)
   where the user is already authenticated in the web app, paired with a
   backend surface for when the tab is closed.

## What the spec must name for the chosen surface

- **Auth scopes:** read and write separately, least privilege per operation;
  the agent acts as the user, never with broader rights than the user.
- **Idempotency:** every write an agent can retry carries an idempotency key or
  is naturally idempotent; a retried call never double-applies.
- **Audit log:** agent-initiated writes are recorded with actor, operation,
  target and outcome, visible to the user whose agent acted.
- **Confirmation boundary:** which writes need the human in the loop (deletes,
  bulk changes, anything irreversible or money-moving) and how that confirmation
  reaches the human, not just the agent.
- **Errors an agent can act on:** machine-readable failure reasons, not prose
  meant for a chat bubble.

## When an in-app agent is still the answer

Allowed, with the burden of proof on it. The card records which case applies:

- **Proprietary context** the user's agent cannot reach and the product cannot
  expose (state why it cannot be exposed).
- **Efficiency:** a specialised in-product flow is measurably cheaper or faster
  than the user's general agent for this task (state the measure).
- **Regulatory or trust boundary:** the data must not leave, or users will not
  hand critical context to a bespoke agent — note this usually argues *for* the
  callable surface, so say why it argues the other way here.
- **Onboarding or marketing surface:** the in-app agent is the demo people can
  try, with the callable interface underneath it, so the feature still works
  from the user's own agent once they are hooked. A callable interface alone is
  hard to sell; an agent alone is hard to keep. Ship the demo, keep the door.
