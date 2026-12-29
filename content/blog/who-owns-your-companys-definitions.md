---
title: "Who Owns Your Company's Definitions? A Practical Guide to Ontology Ownership"
description: "Three teams ask the same AI assistant how many active customers there are and get three numbers. Here is who should decide, and how the decision sticks."
pubDate: 2026-12-29
tags: ["Enterprise AI", "AI Governance", "Compliance", "GenAI"]
draft: false
---

![Three teams, three customer counts, and one owner who makes the ruling](/assets/blog/who-owns-your-companys-definitions.webp)

*Part 1 of 3 in a year-end series on business context.*

## The case: how many active customers do we have?

A 1,200-person professional services firm is preparing its quarterly board pack. Someone asks the firm's new AI assistant a simple question: how many active customers do we have?

Three people ask it, from three teams, and get three numbers.

> **Sales: 412.** Any customer with an open opportunity or a signed engagement in the last 12 months.

> **Finance: 368.** Any customer invoiced in the last 12 months.

> **Service: 451.** Any customer with a support entitlement, paid or not.

Each number is correct by its own team's rules. The assistant did not make a mistake. It picked one of three definitions, and nobody at the firm had ever decided which one "active customer" means.

This post is not about which definition is right. It is about who gets to decide, and how the decision sticks once it is made.

## Why "the data team" is the wrong default

When definitions clash, the dispute usually lands with the data or IT team, because they built the reports. That rarely works.

The data team knows how the numbers are calculated. It does not own what they mean. If it picks the finance definition, sales rejects the board pack. If it picks the sales definition, finance does. The team ends up maintaining all three versions in different reports, and the argument carries on.

AI raises the stakes. A dashboard sits in a meeting room. An AI assistant answers anyone, instantly, in plain language, so a disagreement that once stayed inside a reporting team now shows up in front of the board, or a client.

## Four roles that make definitions stick

Firms that settle these disputes for good tend to give every core business object four roles.

| Role | Usually who | Decides | Does not decide |
|---|---|---|---|
| **Owner** | The senior leader closest to the object, such as the commercial director for customers or the CFO for invoices | The definition, the rule for when two records are the same thing, and who may see what | How each system implements it |
| **Steward** | Someone in the owner's team, a few hours a week | Day-to-day upkeep: logging changes, triaging disputes, keeping the definition current | Contested changes, which go to the owner |
| **Contributors** | The people who run each system: CRM admin, ERP lead, service desk manager | How their system maps to the definition | The definition itself |
| **Consumers** | Everyone else, including every AI tool | Nothing. They raise issues with the steward | |

The important line is the first one. The owner is a business leader, not a technical one, because the decision is about how the business counts, not how the database works.

## The ruling

At the services firm, the commercial director takes ownership of "customer." After one meeting with sales, finance and service, the ruling is:

- **Active customer** means a customer invoiced in the last 12 months, or one with a signed engagement not yet invoiced.
- Two other counts are kept, but under different names: **pipeline customer** for sales and **supported account** for service.

That second point is the one most firms miss. The goal is not to force every team onto one number. It is to give each number its own name, so nobody uses one word for three things. Once the variants have names, the AI assistant can answer "368 active customers" and, when someone asks, say which definition it used and how the other two counts compare.

## The decision log

A ruling that lives only in meeting notes is forgotten within a quarter. Firms that make definitions stick keep a short decision log, one entry per term.

```
Term:             Active customer
Owner:            Commercial Director
Steward:          Revenue operations lead
Definition:       Invoiced in the last 12 months, or signed engagement
                  not yet invoiced
Named variants:   Pipeline customer (sales); Supported account (service)
Source of truth:  Finance system for invoices; CRM for signed engagements
Why:              Board pack showed three different counts (Dec 2026)
Decided:          2026-12-14
Next review:      Every six months, or when a system is added or replaced
```

Two lines in that entry do most of the work. "Why" stops the same argument from reopening a year later, when nobody remembers the reason. "Source of truth" tells every system and every AI tool where the authoritative answer comes from.

## How much effort this really takes

Less than most firms fear. The terms that cause real disputes are usually a short list: customer, active, revenue, margin, headcount, project status, and a handful of industry-specific ones. Each disputed term typically needs one decision meeting and a log entry. After that, the steward's job is mostly noticing when something changes, such as a new system, an acquisition or a new product line, and asking the owner whether the definition still holds.

## Three signs ownership is missing

- The same question gets different numbers depending on who asks, or which tool they use.
- People routinely add "depending on how you count it" to answers in meetings.
- The most trusted definition lives in a slide deck from two years ago, and nobody knows who made it.

If any of these sound familiar, AI will not fix them. It will repeat them faster.

## Where to start this week

Think of the last leadership meeting where two people argued about a number. Name the term behind the argument. Name an owner for it. Write the first entry in the decision log, even if the ruling has not been made yet. That one entry turns an argument into a decision waiting to be made.

## Where Anvax Fits

Anvax is the context layer for business AI. It keeps a firm's agreed definitions, the systems each one comes from and the reasons behind them in one place inside the firm's own cloud, and supplies them to every AI tool the firm uses, so an answer can say which definition it used and where the number came from.

*An AI tool can only be as consistent as the decisions behind it.*
