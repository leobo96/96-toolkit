# Audit an existing feature

Goal: a map a reader can check, so nothing is forgotten when the feature is
reworked. It serves people first; the next design step inherits it.

## Steps

1. Find the code path, its unit tests and its end-to-end specs. Run the
   unit tests of the feature. End-to-end runs need the person's consent.
2. Write what it does today: entry points, inputs, each branch, each output.
3. List every block and guardrail: validations, disabled states, errors,
   eligibility rules, silent fallbacks.
4. Turn them into limits. For each: a product choice, a technical
   constraint, or a possible defect; and how it is known:
   `test` (a test asserts it), `code` (read, not run), `seen` (tried).
5. Match each request to the limits it hits, then list the side effects of
   lifting each one (other modes, rounding, residuals, data that depends on
   it, other areas that read the same model).
6. Mark limits that are independent of every request. A possible defect
   goes to the bug flow as a hypothesis until a test or a run shows it.
7. **Probe the engine before calling a request impossible.** Feed the core
   function the asked-for input (a throwaway test, deleted after) and check
   that each guard you read is really called: an unused validator is not a
   limit. The block may sit only in the screen.
8. Rate the area: importance to the product's method, frequency of use,
   number of dependent areas. Say the source of each.

## Output

| Limit | Kind | Known from | Requests that hit it | Side effects |
|---|---|---|---|---|

Ask the product owner about a limit only when the answer changes the
recommendation: "still wanted, or do you want to revisit it?".
