# The reader who knows nothing and distrusts AI text

Write every deck for this person, unless the user names a narrower reader and
says what that reader already knows:

- They were in no meeting and read no thread, ticket or earlier version.
- They open the deck alone, with nobody presenting, and will not read the
  speaker notes.
- They have read a lot of machine-written text. At the first sign of it they
  stop trusting the slide and start skimming.

The deck passes when this reader can say, after one reading, what the thing
is, what is wrong, what is proposed, what they are asked to do, and by when.

## Give the context first

Before the first finding, one slide (or a band on the problem slide) says:

| Question | Example of an answer |
|---|---|
| What is the thing under discussion? | "Rebalancing: bringing a portfolio back to the planned weights" |
| Who uses it, and how much? | a figure with its unit |
| Why are we talking about it now? | the event that opened the question |
| What does each recurring term mean? | one concrete example per term |

Show it: a before and after, one worked example, a screen. A definition with
no example is often not understood.

## Words on the slide

- A title is a full sentence with a subject and a verb. Read all titles in
  order: they tell the story to someone who sees nothing else.
- A term is explained where it first appears, in words the reader already
  has. If explaining it costs more than replacing it, replace it.
- One word, one meaning, across the whole deck. Two different limits are not
  both "the threshold".
- No internal codes: ticket IDs, requirement numbers (R1, R2), evidence
  grades, environment names, option letters. Give things names.
- Method and framework names go to the notes or the appendices. The slide
  says what the method found.
- An action names who does what and by when. "To be named" is an answer; a
  verb with no actor is not.
- A verb keeps its object: not "understand how and when", but "understand
  how and when to rebalance".
- A figure keeps its unit and its base: "17 of 41 conversations", never a
  bare "17/41", and never customers when the count is of conversations.
- A footer carries the source in a few words. Explanations of how a number
  was counted go to the method slide.

## Cutting has a floor

Cut what repeats. Never cut the subject, the verb or the thing a sentence
refers to: a short line the reader has to decode costs more than a longer one
they read once. Telegram style is AI slop too.

## AI slop: find it and remove it

These work in any language. Judge each by what it does for the reader; one
match proves nothing.

| Pattern | Looks like | Write instead |
|---|---|---|
| Contrast with a claim nobody made | "not X, but Y" | Y |
| Closing line that repeats the slide | "That is the real win." | nothing |
| Wise-sounding saying | "trust is the currency of..." | what happened |
| Run-up before the point | "Here is what matters:" | the point |
| Items padded or trimmed to three | three nouns, two ideas | the real items |
| Colon or semicolon chains as titles | "First X, then Y; Z only if" | one sentence |
| Labels stacked in place of sentences | "Status: provisional · Open: 3" | a sentence |
| Arrows, dashes, middle dots joining ideas | "staging → prod · later" | words that say how they relate |
| Inflated or stock words | "crucial", "robust", "seamless" | the fact |
| Stacked hedges | "could potentially suggest" | one hedge, the true one |
| Text about the document itself | "the table below compares" | the comparison |
| Bold on every noun | emphasis everywhere | emphasis on one thing |
| Every slide built alike | three boxes, then three boxes | the shape the content has |

While rewriting, keep: every number, name and date; the difference between
decided and proposed, tested and assumed, a cause and a coincidence; the
strength of each conclusion; direct quotes, character by character.

## Cold read: the gate

The author cannot judge this: they know what they meant.

1. Render every slide to an image.
2. Give only the images, in order, to a fresh reader (a subagent with no
   context, or a person). Send no summary, no glossary and no hint of the
   intended message.
3. Ask, per slide: what it says in one sentence; every word, label or number
   they did not understand; what they are asked to do; which sentences sound
   machine-written.
4. Ask, for the whole deck: the problem, the proposal, their action and the
   date.
5. A slide fails when the answer in one sentence is missing or wrong, or a
   term stays unknown. The deck fails when step 4 is wrong.
6. Fix, render again, and give the images to another fresh reader. Repeat
   until no slide fails. A reader who saw an earlier version cannot judge
   the new one.

The patterns table is adapted from the `humanizer` skill; see `NOTICE.md`.
