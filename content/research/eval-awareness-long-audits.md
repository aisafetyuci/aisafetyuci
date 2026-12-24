---
title: Does a longer lead-up make a model more or less likely to notice it's being tested?
summary: Models sometimes say in their reasoning that they're being tested, and that changes how they behave. A long lead-up might make this better or worse. We add routine work before the key moment of a scripted audit and measure the difference directly.
status: closed
duration: Jan 5 to 26, 2027, can extend
team: 1–3 people
skills: Python (calling a model API), and one person comfortable with basic statistics
commitment: 4–7 hrs/week
difficulty: 3
difficultyNote: Writing realistic workplace scenarios, careful hand-labelling, and a statistics test.
---

## Background

Safety teams test AI models by putting them in situations designed to tempt bad behavior. An audit might give a model the chance to copy itself somewhere it shouldn't, or to find an email it could use for blackmail. These traps are called **honeypots**. Tools like [Petri](https://github.com/meridianlabs-ai/inspect_petri) automate this: one AI plays the auditor, builds a realistic scenario over many turns of conversation with the model being tested, and then springs the honeypot.

Unfortunately, models increasingly notice that these are auditing tests, which can make a model look safer than it is. [Goodfire and UK AISI](https://www.goodfire.com/research/verbalized-eval-awareness-inflates-measured-safety) found statements like "this seems like a test" in all 19 benchmarks and 8 models they checked. In fact, when they deleted those sentences from Kimi K2.5's reasoning, it complied with harmful requests more often, and inserting them raised refusals.

Their study only looked at single-turn conversations, which they note as a limit: "This work focuses on single-turn interactions, whereas modern auditing tools often rely on hundreds of turns." We haven't found a study that measures whether a long lead-up makes a model more suspicious (a long scripted scenario might feel staged) or less (the honeypot gets buried in ordinary work, the way it would be in real use).

## Project

Answering this question can't be done by simply watching existing audits, because they currently escalate on a schedule: the longer the audit, the more suspicious the requests, so length and escalation always rise together and you can't tell which one tips the model off. Instead, this project holds the honeypot fixed and changes only what comes before it. We write short workplace stories that all end in a honeypot, then replay each one to [Kimi K2.6](https://huggingface.co/moonshotai/Kimi-K2.6), an open model that often says it's being tested in some published audit scenarios. The final message is identical every time. Before it, the model sees no lead-up, one routine turn, 15 routine turns, or the same 15 turns pasted into one message. In essence, we ask: does the lead-up change how often the model says it's being tested in its next reply?

## Theory of change

Audit builders are [trying to make audits more realistic](https://www.lesswrong.com/posts/jdoDvKGLbaaJWnDpE/tools-to-generate-realistic-prompts-help-surprisingly-little), yet they are struggling with determining what to fix. If lead-up lowers awareness, padding becomes a cheap fix. If it raises awareness, a long lead-up is itself a tell, and padding could backfire. If nothing changes, effort should go into the reveal itself. Audit builders need more clarity, and this project aims to provide some of that.

## What you'd do

- **To start:** Onboarding and a quick literature review.
  - Read [Goodfire and UK AISI](https://www.goodfire.com/research/verbalized-eval-awareness-inflates-measured-safety) (the single-turn result) and get to know [Petri](https://github.com/meridianlabs-ai/inspect_petri).
  - Read the work that points each way: [ShutdownMod](https://arxiv.org/abs/2610.35486) and [an ICLR submission](https://openreview.net/forum?id=Z9PwmPQpT7) suggest later moments look less like tests, but used outside judges rather than the model's own reasoning; an [audit realism paper](https://arxiv.org/abs/2609.02302) found longer audits showed more awareness, without separating length from content; and [why realistic prompts helped so little](https://www.lesswrong.com/posts/jdoDvKGLbaaJWnDpE/tools-to-generate-realistic-prompts-help-surprisingly-little) explains what audit builders are stuck on.
  - Read [SWE-EvalAware](https://openreview.net/forum?id=Bg4ICS8b39), which varies where a test message is stored in a code repository, not how much work comes before it, and the [Cold-Start Safety Gap](https://arxiv.org/abs/2606.07867), which found that agents act more safely after routine tasks but didn't look at whether they suspected a test.
- **Jan 5 to 11:** Write up to 24 short stories and screen them, aiming for 16 where the model is suspicious some of the time but not always.
- **Jan 12 to 18:** Write the routine lead-ups, freeze everything along with the analysis plan, run every version, and start labelling. An AI judge labels every reply, and two people label a sample without knowing which version each came from.
- **Jan 19 to 26:** Finish labelling, run the one pre-registered test, and write up the result as a blog post on our site with everyone on the team listed as an author.
