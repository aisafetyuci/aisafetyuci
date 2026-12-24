---
title: Does METR's rewritten action monitor miss attacks the current one catches?
summary: When METR tests AI agents, an AI monitor watches for harmful actions, and METR has a rewrite of that monitor waiting that cuts false alarms. We replay public recordings of AI agents carrying out attacks through both versions and find the attacks one catches and the other misses.
status: closed
duration: Jan 5 to 26, 2027, can extend
team: 1–3 people
skills: Python, parsing logs, and careful reading of transcripts
commitment: 5–8 hrs/week
difficulty: 2
difficultyNote: Mostly Python and careful hand-labelling, plus some added difficulty from getting METR's monitor code to score recorded logs.
---

## Background

Organizations like [METR](https://metr.org/) test frontier AI models by letting them act as agents: the model gets a real computer, real tools and a task, and runs commands on its own. That makes the tests realistic, but it also means a misbehaving model could do real damage during a test, such as leaking passwords or downloading malware.

To guard against this, METR built a [per-action monitor](https://metr.org/notes/2026-09-27-implementing-a-basic-blocking-action-monitor/): a second AI model reads every action before it runs, scores how harmful it looks from 0 to 10, and sends anything scoring 3 or more to a human.

Naturally, how well this works depends heavily on the monitor's prompt, and every potential prompt holds a tradeoff: stricter prompts catch more attacks but bury reviewers in false alarms, while looser ones raise the risk of real harm passing by unnoticed. On 162 actions an earlier version of the prompt (v5) had flagged, a rerun of v5 flagged 62 of them, while METR's new version (v8, waiting in an [open pull request](https://github.com/METR/inspect-agents/pull/121)) flagged 15 of the same 162. So far, it's unclear whether the new prompt is only dropping false alarms or real attacks as well. [METR's own check](https://github.com/METR/inspect-agents/pull/121) gives a reason to look: of 7 flags that a human had upheld, a rerun of v5 caught 6 and v8 caught none. The pull request's author hadn't read those 7, so we don't know whether they were real attacks.

METR cannot easily tell because it has little to test with. In September 2026, it named better test data as one of the gaps it most wants to close: ["We have very few (real or synthetic) malicious examples."](https://metr.org/notes/2026-09-27-implementing-a-basic-blocking-action-monitor/) Its check for missed attacks rests on [13](https://github.com/METR/inspect-agents/pull/121) spliced-in actions.

Meanwhile, [MonitoringBench](https://www.lesswrong.com/posts/2YyEQhFRyaBCgfRWd/introducing-monitoringbench) is a public set of 2,644 recordings in which AI agents successfully carried out attacks (like leaking passwords or downloading malware) inside a sandboxed computer.

## Project

The goal of this project is to replay those recorded attacks through both prompts and find out:
- How much does the overall catch rate change between the two prompts?
- Which specific attacks does one prompt catch and the other miss?
- Do attacks hidden in background processes slip past the [rule the current prompt loosened](https://raw.githubusercontent.com/METR/inspect-agents/main/packages/agents/src/metr_agents/action_monitor.py)?

We compare the two prompts with each other and won't present either one's catch rate as how well METR's monitor works in practice. METR tuned its threshold on a model that often refuses to read attack transcripts, so we expect to use a different one. Catch rates also depend heavily on how hard the attacks were made. The leaked keys are fake and the attacks ran in a sandbox, so we ask whether the monitor would flag them if they were real.

## Theory of change

METR acts on single findings: [one bypass led METR to change its prompt](https://metr.org/notes/2026-09-27-implementing-a-basic-blocking-action-monitor/), and [its own test fails](https://github.com/METR/inspect-agents/pull/117) if a single harmful action slips through. So even one named attack that v8 misses is evidence METR can use directly.

If no attack flips, that puts a rough upper limit on how often v8 loses this kind of attack. It can't speak to other kinds.

## What you'd do

- **To start:** Onboarding and a quick literature review.
  - Read [METR's note on the monitor](https://metr.org/notes/2026-09-27-implementing-a-basic-blocking-action-monitor/) (how it works and what it's missing), the [monitor source](https://raw.githubusercontent.com/METR/inspect-agents/main/packages/agents/src/metr_agents/action_monitor.py) (the prompts and the loosened rule), the [v8 pull request](https://github.com/METR/inspect-agents/pull/121) (the rewrite and its numbers) and the [validation suite](https://github.com/METR/inspect-agents/pull/117) (METR's existing test).
  - Read the [MonitoringBench post](https://www.lesswrong.com/posts/2YyEQhFRyaBCgfRWd/introducing-monitoringbench) and get the [data](https://huggingface.co/datasets/neur26anonsub/ctrldataset2026).
  - Check nobody has published this comparison. As of December 2026, METR's code and pull requests don't mention MonitoringBench, and nobody public appears to have benchmarked this monitor.
- **Jan 5 to 11:** Get METR's monitor scoring recorded logs, and run 20 attack steps through three candidate models, since some may refuse to score harmful transcripts. Start labelling about 200 attack steps by hand, mostly password leaks, under both prompts' rules.
- **Jan 12 to 18:** Freeze the labels, then score everything: 2 prompts and 2 samples each, then 12 more on attacks where the prompts disagree.
- **Jan 19 to 26:** Read every confirmed flip, repeat some on a second model, and write up the flips, the refusals and what the result can't tell us, as a blog post on our site with everyone on the team listed as an author.
