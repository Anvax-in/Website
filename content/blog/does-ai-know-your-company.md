---
title: "Does an AI Model Know Anything About Your Company?"
description: "Why general-purpose AI models answer confidently about your firm even with nothing connected, and the four ways real tools close the gap between model and company knowledge."
pubDate: 2026-12-15
tags: ["Enterprise AI", "AI Governance", "Model Risk", "GenAI", "Self-Hosted AI"]
draft: false
---

![Illustration titled "Does an AI Model Know Anything About Your Company?" showing the question "Who are our ten largest clients?" with three sample AI answers labeled honest, generic, and invented](/assets/blog/does-ai-know-your-company.webp)

*Part 1 of 3 in a series on LLM intelligence, enterprise knowledge and enterprise intelligence.*

Short answer: a little, and almost none of what matters.

The longer answer depends on what "know" means for a model, and on what the AI tool is handed at the moment someone asks a question. The quickest way to see where the boundary sits is to test it.

## Five questions for a stranger

Picture a capable new hire on their first morning. Well read, quick with numbers, a better writer than most of your staff. They have never opened a single company file. Ask them five questions:

1. Who are our ten largest clients?
2. What did we agree with the largest one about pricing?
3. Which projects are behind schedule?
4. What is our policy on contractor expenses?
5. Who should I ask about a disputed invoice?

A sensible new hire answers all five the same way: "I don't know yet."

Now ask a general-purpose AI model the same questions, with nothing connected to it. The answers tend to fall into three groups.

> "I don't have access to your company's client records."

This one is honest. The model knows where its knowledge stops.

> "Most firms of your size reimburse contractor expenses against receipts, within a monthly limit agreed in the contract."

This one is generic. It is true of many firms and has not been checked against yours.

> "Your largest client is likely to be one of your longest-standing accounts, with pricing reviewed annually."

This one is the problem. It has the shape of a real answer, and it is based on nothing. Ask a more pointed version of the question and some models will go further and supply a name, a figure or a date.

The third group does the damage, because it reads exactly like the first two. To see why it happens, it helps to look at what a model actually learned.

## What a model learned, and when it stopped

A large language model is trained on a very large body of text: public web pages, books, code, articles and other licensed material. Training teaches it patterns. How sentences are built, how arguments hold together, which ideas tend to sit near each other. When training ends, what it learned is fixed, up to a date usually called the knowledge cutoff.

That leaves a model with four very different levels of knowledge:

| What it knows | An example | How far to trust it |
|---|---|---|
| How to read, write and reason | Summarizing a contract, drafting a reply, comparing two options | High, and improving every few months |
| General knowledge of the world | How a reinsurance treaty works, what a balance sheet shows | Broad, but frozen at the cutoff and thin in specialist corners |
| Public facts about your firm | Your website, press coverage, public filings | A few pages about a business that holds millions of its own |
| Your firm's records, decisions and definitions | Your clients, your pricing, why a discount was given, what "active client" means | Nothing at all |

The bottom row is the one your staff need most. It is also the one no model upgrade will ever fill, because none of it was in the training data and none of it will be.

## Why it guesses instead of stopping

A language model is built to produce the most likely continuation of the text in front of it. When a question is about your firm and the facts are missing, the most likely continuation is whatever is true of a typical firm.

That is not a lie in any human sense. It is a pattern doing what patterns do.

The trouble is that firms differ from the typical case in exactly the places that matter at work: the pricing exception agreed three years ago, the client that is "active" in sales but "dormant" in finance, the supplier dropped after a quality problem. A model filling gaps with the typical answer will be wrong most often where being wrong is most expensive.

A confident answer is not evidence that the model knows. It is evidence that the question looked like questions it has seen before.

## Four ways firms fill the gap

Every AI tool used at work closes this gap somehow. The method decides how good the answers can be.

- **Pasting documents into the chat.** Fine for a one-off task. It does not scale, leaves no record of what was shared, and often sends company data into tools nobody approved.
- **Retrieval.** The tool searches the firm's documents and passes the most relevant passages to the model along with the question. This is how most work assistants operate. It works well when the answer is written down in one or two places and the index is current.
- **Live connections.** The tool queries business systems such as the CRM or the service desk at the moment of the question, often through a standard like the Model Context Protocol. This brings in today's records rather than last month's copy.
- **Fine-tuning on company data.** It can shift a model's tone and vocabulary. It also bakes in a snapshot, cannot respect who is allowed to see what, and cannot show where an answer came from. For teaching a model your business, it is usually the wrong tool.

## The "give it everything" trap

As context windows grow, a tempting shortcut is to hand the model every document that might be relevant and let it sort things out.

Research points the other way. In "Lost in the Middle," a 2023 study by researchers at Stanford and elsewhere, models used information best when it appeared at the beginning or the end of their input, and noticeably worse when it sat in the middle. Accuracy also fell as the input got longer, including for models designed for long inputs. Models have improved since, and results vary by model, but the direction of the finding has held up well in practice.

So the work is selection. Five current passages that the person is allowed to see beat a thousand loosely related ones.

## So, does it know your company?

It knows how to read, write and reason.

It knows the world, as of its cutoff.

It does not know your firm, and it will not learn your firm by being upgraded. Whatever it gets right about your business, it gets right because of what it was handed at the moment of the question.

Try the five questions on the tool your staff use most, with nothing connected. Count how many answers land in the third group. That number is a fair measure of how much your firm is currently relying on a model's general knowledge to stand in for its own.

## Where Anvax Fits

Anvax is the context layer for business AI. It leaves the model to do what models are good at and supplies what no model has: the right part of what your firm knows, from current sources, checked against what each person may see, with every answer traceable to where it came from. It runs inside your own cloud and serves the AI tools your staff already use, including Copilot, ChatGPT, Claude and Anvax's own assistant.

*The model brings the intelligence. Your firm has to bring the knowledge.*