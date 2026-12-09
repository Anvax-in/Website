---
title: "Recursive Self-Improvement, Explained for People Who Run Businesses"
description: "AI is now helping build the next AI. Learn what recursive self-improvement is, what is still unproven, and the one test every firm should run on its own AI."
pubDate: 2026-12-09
tags: ["Enterprise AI", "AI Governance", "Model Risk", "GenAI", "AI Audit"]
draft: false
---

![A diagram of a self-improvement loop in which AI builds the next version of AI, and an evaluator checks each change](/assets/blog/recursive-self-improvement-explained.webp)

Over the Labor Day weekend in 2026, OpenAI published a post describing how AI is now being used to build AI inside the company. Two numbers stood out. As of mid-August, its research organization was using 3.1 agent-workdays of effort for every workday of human labor, and before June, agent time had still been below human time. OpenAI also said it had reached a goal set the previous autumn: an "automated research intern" by September 2026. Its next stated target is an automated AI researcher, working under human supervision, by March 2028.

That is the clearest public sign yet of an idea that used to live mostly in science fiction and research papers: recursive self-improvement. It is worth understanding plainly, without the hype and without dismissing it, because it changes how fast the tools a firm depends on will change.

**Recursive self-improvement is not a machine rewriting itself overnight. It is a loop in which AI helps build the next version of AI, and each turn of the loop can make the next turn faster.**

## The idea in one paragraph

The idea goes back to the mathematician I. J. Good in the 1960s. If a machine can do the work of improving machines, then each improved machine is better at improving the next one. A normal improvement curve flattens as problems get harder. A recursive one can speed up, because the thing doing the improving keeps getting better. Whether that actually happens, and how fast, depends on one thing more than any other: whether each improvement can be checked.

## Three loops that already run

**Loop one: AI improving the systems AI runs on.** In May 2025, Google DeepMind described AlphaEvolve, an agent that pairs Gemini models with automated evaluators and uses an evolutionary process to improve on the most promising ideas. One heuristic it discovered for Google's data center scheduler had been in production for over a year and continuously recovers, on average, 0.7% of Google's worldwide compute. It also sped up parts of the training process for the Gemini models that AlphaEvolve itself is built on.

**Loop two: an agent improving its own code.** Researchers behind the Darwin Gödel Machine built a coding agent that modifies its own code and keeps each change only if it scores better on coding benchmarks. Over many rounds, its score on the SWE-bench benchmark rose from 20% to 50%. The researchers ran it with sandboxing and human oversight.

**Loop three: AI doing the work of AI research.** This is the OpenAI example above, and similar work is under way at other labs. Agents increasingly do the implementation and experimentation. OpenAI's own breakdown showed high-level research planning remained rare for agents.

## What is still unproven

None of this is the runaway loop of science fiction, and serious people are careful to say so. A RAND paper in 2026 noted that engineers at frontier labs typically report AI-assisted gains of roughly 1.4 to 2 times their baseline, but that controlled studies suggest self-reported gains can overstate what is actually achieved. Agent-workdays measure how long agents run, not how many breakthroughs they produce. Supervision is a real bottleneck: someone still has to decide which results matter.

## The lesson inside every working loop

Look closely at the loops that do work, and they share one feature. AlphaEvolve pairs its models with automated evaluators that verify answers. The Darwin Gödel Machine keeps a change only after testing it on a benchmark. Each loop has a reliable way to score whether a change made things better.

That is the part that transfers to a business. Self-improvement, whether in a lab or in a firm's own AI tools, only works where there is a trustworthy way to check each change. Without an evaluator, a loop does not improve. It drifts.

> **A loop is only as good as the thing that checks it.**

## What it means for a firm that uses AI

**Models will change faster than contracts.** If labs are using AI to speed up their own research, new models will keep arriving quickly. A firm tied to one model, through one vendor, will either fall behind or renegotiate constantly. The practical response is to keep the choice of model separate from everything else.

**Your own AI should improve from use, but only with a scorecard.** Every firm has the raw material for its own small improvement loop: the questions people ask, the answers they accept, the corrections they make. Turning that into improvement needs the same thing the labs need, a way to score. That means a test set of the firm's real questions with known good answers, and a record of which sources each answer used.

**Every change needs a record.** When a model, a prompt or a setting changes, the firm should be able to see what changed, when, and whether answers got better or worse. In a fast-moving loop, "it seemed fine" is not evidence.

**The firm's own context is what lasts.** Models will be replaced. The firm's knowledge, how its systems connect and who may see what are the parts that carry over from one model to the next. That is where durable investment belongs.

## A test you can start this week

Write down 30 questions people at your firm actually ask an AI tool, with the answer a knowledgeable colleague would give and the document that answer comes from. Run them through your current tool and score each one: right, partly right or wrong, with the right source or not.

Keep that list. Every time a model, setting or connected source changes, run it again. That list is your evaluator. Without it, no firm can tell whether its AI is getting better, however fast the labs move.

## Where Anvax Fits

Anvax is the context layer for business AI. It keeps the firm's knowledge, connections and permissions in one place that does not change when the model does, records every answer with the sources and model behind it, and lets a firm measure accuracy against its own test questions before and after any change. A memory and feedback loop that learns from accepted and corrected answers is the next layer we are building on top of that record.

*The labs will keep speeding up the models. The firm's job is to keep score.*
