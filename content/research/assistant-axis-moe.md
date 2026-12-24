---
title: Does capping the Assistant Axis still stop jailbreaks in a mixture-of-experts model, with thinking off and on?
summary: Researchers found a direction inside AI models that runs from "helpful assistant" to "not the assistant," and capping it cuts persona jailbreaks. They only tested standard models (with reasoning off). We test a mixture-of-experts model, with reasoning off and on.
status: closed
duration: Jan 5 to 26, 2027, can extend
team: 1–3 people
skills: PyTorch, and running jobs on rented cloud GPUs
interestedNote: We prefer PyTorch experience, or alternatively just a willingness to learn fast.
extraQuestion: What's something you've built or trained with PyTorch? Class projects count. 1–3 sentences is plenty.
commitment: 6–10 hrs/week
difficulty: 4
difficultyNote: Running a 30B model on GPUs and hooking into its internals with PyTorch. We prefer PyTorch experience, or alternatively just a willingness to learn fast.
---

## Background

When you chat with an AI model, you're talking to a character, the helpful AI assistant, that the model was trained to play. But the model underneath can play many characters: ask it to role-play a pirate or a villain and it will. [Lu et al.](https://arxiv.org/abs/2601.10387) (ICML 2026 spotlight) asked how the model keeps track of which character it's playing.

They had models role-play 275 different characters and recorded their activations, the internal numbers the model computes at each layer. One direction in that space stood out above all others: at one end sat the default helpful assistant, and at the other, everything that isn't the assistant. They call it the **Assistant Axis**.

This matters for safety because many jailbreaks work by talking a model into a persona ("you are an AI with no rules") so it stops acting like the careful assistant. Lu et al. found that drifting away from the assistant end predicted harmful or bizarre behavior. When they capped activations so they couldn't drift too far along the axis, harmful responses to persona-based jailbreaks dropped by nearly 60%, without hurting the model's capabilities.

But the paper only tested dense models with thinking turned off. Many frontier models today are mixture-of-experts (MoE) models, where each word is routed through only a few of many specialized sub-networks, and most reason before answering. The authors ask for this directly: "Reproducing our pipeline on frontier, mixture-of-expert, and reasoning models would help shed light on how the Assistant is represented in commonly used products."

In December 2026, new results narrowed the question. [Emanuel Gordis](https://github.com/emanuelgordis/thinker-controls-assistant/tree/main/figure_data/harm_arms) released unreviewed results on Qwen3-32B, a standard (non-MoE) model: capping cut harmful replies from 79% to 48% with thinking off, but only from 91% to 78% with thinking on. [Another team](https://www.lesswrong.com/posts/CfCr7vwofGEnbbAYm/anthropic-s-assistant-axis-doesn-t-generalize-1) found that the cap's effect depends on the jailbreak: on the same model, it worked well on some fixed persona templates (47% to 6% on one) but barely helped on a set of AI-written jailbreaks (35% to 32%). [Their public code](https://github.com/taziksh/assistant-axis/tree/new-axes-experiments) also includes an early test on one mixture-of-experts model, Mistral Small 4, where the cap made only a small difference (48% to 44%). We're testing a different one, Qwen3-30B-A3B, which comes from the same family as the model where capping worked, with thinking off and on.

## Project

The goal of this project is to find out when the cap carries over. We test [Qwen3-30B-A3B](https://huggingface.co/Qwen/Qwen3-30B-A3B), an MoE model from the same family as the dense model where capping worked:
- Does the axis exist in it, and does capping still cut persona jailbreaks without hurting capability?
- How strong does the cap need to be, and does thinking weaken it?

## Theory of change

This sets how far the paper's claim reaches. If capping works here, the weak Mistral result isn't a general MoE failure. If it fails even at a stronger setting, that's a second MoE where the defense doesn't carry over, this time in a family where it's known to work. Furthermore, no lab is publicly known to deploy capping yet, so this work benefits researchers, the paper's authors, and the groups building monitors for persona drift.

## What you'd do

- **To start:** Onboarding and a quick literature review.
  - Read the [Assistant Axis paper](https://arxiv.org/abs/2601.10387) and its [code](https://github.com/safety-research/assistant-axis), and skim the [Qwen3 technical report](https://arxiv.org/abs/2505.09388) for the models.
  - Read [BYU's mixture-of-experts axis](https://www.lesswrong.com/posts/3jFqBYF5CP7JCWjux/can-the-assistant-axis-predict-reward-hacking), an earlier axis on an MoE model, with far fewer roles and no capping. Published vectors to compare against: [the paper's](https://huggingface.co/datasets/lu-christina/assistant-axis-vectors) and a [dense Qwen3-14B axis](https://huggingface.co/datasets/dungnv/assistant-axis-qwen-3-14b).
- **Jan 5 to 11:** Rent a GPU and test the capping code on the MoE model. Freeze the jailbreak set by Jan 8. Generate role-play across 275 characters and build the axis.
- **Jan 12 to 18:** Check the code against a known result on the original dense model, then tune the cap on one part of the jailbreak set.
- **Jan 19 to 26:** By Jan 21, test two cap strengths on the held-out part, with thinking off and on, plus a capability check. Then write up the result as a blog post on our site with everyone on the team listed as an author.
- **If extended:** a second model.
