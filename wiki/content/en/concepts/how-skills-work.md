# How skills work

A skill is one folder, one `SKILL.md`, one capability. Its name describes what it does, never who does it: roles are agents, capabilities are skills.

## Anatomy

- **Frontmatter** is the machine-readable contract: name, description, whether a user or only an agent invokes it, and a `capabilities` block declaring inputs, outputs, preconditions and effects.
- **Body** is the policy: when to use it, the checklist, the output shape, what it must never do.
- **References** hold the depth that would bloat the body, loaded only when the task reaches for them.

## Who invokes what

Most public skills are invoked by agents, not typed by hand: the description is written for the dispatcher deciding whether this skill fits the brief. User-invoked commands exist too, and they are the owner's, in the `admin` plugin. Soul skills are a third kind: composition layers that load catalogues into an agent persona. They are not listed in the Skills index; each one is read on its agent page.

## Finding one

With this many skills, nobody browses. Search by problem — CI failing, a release to sign off, a page to design — or read the index by intent. The skill page shows the brief it takes and the report it returns before you install anything.

## One home per rule

Each rule lives in exactly one skill. Other skills reference it by capability alias through the registry, so a rule can move plugins without breaking every mention. Duplicated rules are how toolkits rot; the registry is the countermeasure.
