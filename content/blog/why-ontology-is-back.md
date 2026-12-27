---
title: "Why Ontology Is Back: A Short History, From Philosophy to AI Agents"
description: "A short history of ontology, from Aristotle to Microsoft Fabric IQ, and why AI agents finally made it a business necessity, not an academic exercise."
pubDate: 2026-12-27
tags: ["Enterprise AI", "AI Governance", "GenAI", "Model Risk", "Compliance"]
draft: false
---

![Illustration titled "Ontology waited fifty years for AI agents" showing a timeline from 1993 to 2025-26 across ontology's history, from Stanford's definition to Microsoft Fabric IQ](/assets/blog/why-ontology-is-back.webp)

*Part 3 of 3 in a series on ontology and business AI.*

For most of the last twenty years, "ontology" was a word that made enterprise software buyers reach for their phones. It sounded academic, it came with long projects and specialist consultants, and plenty of those projects ended as diagrams on a wiki.

Then it came back, and not quietly. Microsoft made an ontology the centerpiece of Fabric IQ. In September 2026, Gartner published a first take arguing that Microsoft's latest updates make ontologies operational, and noted that data and analytics leaders now face a growing range of ontology offerings.

Why now? The short answer is that AI agents need exactly what ontologies were always meant to provide. The longer answer is in the history.

## A timeline

**Around 350 BC: the question.**
Aristotle's *Categories* asks what kinds of things exist and how they can be described. The word "ontology" arrived much later, in the 1600s, for the branch of philosophy that studies being. For two thousand years the idea stayed in philosophy.

**1970s and 1980s: expert systems.**
Early AI tried to capture expert knowledge as hand-written rules and structured facts. Some systems worked well in narrow domains. Most were expensive to build and brittle to maintain, because every new fact and every exception had to be entered by hand.

**1993: a working definition.**
Tom Gruber, then at Stanford, defined an ontology as an explicit specification of a conceptualization. That moved the word from philosophy into computer science: a shared, precise description of the things in a domain that both software and people could use.

**2004: standards.**
The W3C published the Web Ontology Language, OWL, as a recommendation, part of the Semantic Web's vision of a web of machine-readable meaning. The standards were rigorous. Outside research, life sciences and a few large enterprises, adoption was slow. Building and maintaining ontologies by hand was still the bottleneck.

**2012: graphs go mainstream.**
Google launched its Knowledge Graph with the line "things, not strings," starting with hundreds of millions of entities and billions of facts about how they connect. Most people never heard the word ontology, but they saw the result: search that could tell the Taj Mahal the monument from Taj Mahal the musician.

**2023: AI meets the business database.**
Large language models made it possible to ask a database a question in plain English, and early tests showed the limits. In a data.world benchmark, GPT-4 answered business questions over a SQL database correctly 16% of the time. Over a knowledge graph built on an ontology of the same database, it answered 54% correctly.

**2025: the platforms adopt it.**
At Ignite 2025, Microsoft announced Fabric IQ with an Ontology item in public preview. Microsoft described business experts building and evolving the model themselves with no-code tools, and agents grounded in the firm's own entities, relationships and rules.

**2026: ontology becomes shared context.**
At FabCon Barcelona in September, Microsoft extended the Fabric IQ ontology, including reuse of existing Power BI definitions. At Ignite in November, Microsoft IQ combined Work IQ, Fabric IQ, Foundry IQ and Web IQ into an organization's enterprise context, with Fabric IQ described as providing the state of the business through governed data, business entities, relationships and rules. Coverage of the launch listed Fabric IQ ontologies in GitHub Copilot and Fabric IQ connectors for ChatGPT and Claude.

## What changed, and what did not

| What is genuinely different now | What is exactly the same |
|---|---|
| AI can draft a first ontology from existing systems and documents, so it takes weeks, not years | Someone still has to decide what a customer is, and that is a business decision |
| Agents need explicit rules to act safely, so the payoff is immediate | An ontology nobody maintains goes stale, just as it did in 2004 |
| Plain-language questions make the model useful to everyone, not only to analysts | Identity is still the hard part: knowing two records are the same supplier |
| Major platforms ship ontology as a feature, so the idea no longer needs selling | Permissions still have to come from the source systems, or people see what they should not |

## Why agents changed the economics

For twenty years, the case for an ontology was mostly about consistency: everyone using the same definitions. That was valuable but hard to put a number on, so ontology projects competed for budget and often lost.

Agents change the argument. An assistant that answers a question can be wrong, and a person catches it. An agent that raises a purchase order, sends a reminder or updates a record needs to know that the supplier is on hold, that the discount needs approval, that the contract was replaced last month. Those are exactly the things an ontology writes down.

Gartner's first take made a related point: the new tooling still needs business expertise, and governance has to resolve contradictions between business rules and the ontology's formal model.

The ontology stopped being documentation. It became the rulebook an agent works from.

## The risk this time

The old failure was building an ontology nobody used. The new risk is building several.

A firm on Microsoft can now keep an ontology in Fabric. Its CRM, its data warehouse and its service desk each offer their own way of modeling business entities for their own AI features. Each is reasonable on its own. Together, they recreate the original problem one level up: four definitions of a customer, now inside four AI systems instead of four databases.

The firms that avoid this will treat their definitions as their own asset: decided once, kept in one place, and supplied to whichever tools need them.

## Three questions for this quarter

1. **Where will our definitions live?** If the answer is "inside each vendor's AI feature," expect them to drift apart.
2. **Who owns each core object?** One named owner each for customer, contract, supplier and project, with the authority to settle disputes.
3. **Can every AI tool we use read the same definitions?** Including the ones we have not bought yet.

## Where Anvax Fits

Anvax is the context layer for business AI. It builds a firm's understanding of its customers, contracts, people and processes once, from the systems and documents it already has, keeps each source's permissions, and runs inside the firm's own cloud. Every AI tool the firm uses, including Copilot, ChatGPT, Claude and Anvax's own assistant and agents, draws on the same definitions instead of each keeping its own.

*Ontology was always a good idea. AI agents made it a necessary one.*
