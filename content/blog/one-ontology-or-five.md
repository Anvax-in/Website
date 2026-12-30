---
title: "One Ontology or Five? What Happens When Every AI Tool Models Your Business"
description: "Every AI tool now builds its own model of your business. Two firms, six vendor questions, and what to keep under your own control."
pubDate: 2026-12-30
tags: ["AI Governance", "Enterprise AI", "Sovereign AI", "Compliance", "GenAI"]
draft: false
---

![Four AI tools each define a customer differently; one shared context gives them the same definitions](/assets/blog/one-ontology-or-five.webp)

*Part 2 of 3 in a year-end series on business context.*

In 2026, modeling a business stopped being a specialist project and became a product feature. Microsoft put an ontology at the center of Fabric IQ. Data platforms, CRMs and service desks each offer their own way of describing customers, contracts and products for their own AI features.

Each of those is reasonable on its own. Put together, they raise a question most firms have not asked yet: if every AI tool keeps its own model of your business, how many models will you end up with, and do they agree?

Here are two ways the next two years could go.

## Two firms, January 2028

**Firm A** is a 900-person distributor. Over 2026 and 2027 it switched on the AI features in every major system it owns. The CRM's assistant knows customers the way sales sees them. The ERP's agent knows them the way finance does. The data platform has its own ontology, built by the analytics team. The service desk's AI has a fourth view.

In January 2028, the CFO asks two AI tools the same question: which of our top 50 customers are at risk of churning? She gets two lists. They overlap on 31 names. Nobody can explain the other 19 without a week of work, because each tool's definition of "customer," "top" and "at risk" lives inside that tool.

**Firm B** is the same size, with the same systems. In early 2026 it agreed its core definitions once: customer, contract, product, supplier, project. It wrote them down, named an owner for each, and kept them outside any single vendor's product. Each AI tool it added was connected to those shared definitions instead of building its own.

When Firm B's CFO asks the same question in two tools, she gets one list. When the lists of two tools ever differ, the difference is traceable to a data problem, not to two vocabularies.

Both firms spent similar amounts on AI. Only one of them can trust the answers.

## How fragmentation happens

No one decides to have five ontologies. It happens one sensible step at a time.

1. A system vendor ships an AI feature. To work well, it needs to understand the business, so it builds its own model of customers and products from the data it holds.
2. A second system does the same, from its own data.
3. The analytics team builds a third for the data platform, because neither of the first two covers everything.
4. A new agent platform arrives with a fourth.

At every step, someone made a good local choice. The total is a firm whose AI tools disagree in ways that are very hard to see, because each answer sounds confident on its own.

## What it costs

| Cost | What it looks like day to day |
|---|---|
| Conflicting answers | Two AI tools give different numbers for the same question, and meetings turn into reconciliation sessions |
| Repeated work | The same definition is built, tested and fixed in several places, by several teams |
| Hidden drift | One tool is updated after an acquisition; the others are not, and nobody notices for months |
| Harder audits | Explaining how an AI-assisted decision was reached means explaining which tool's definitions applied |
| Lock-in | Definitions built inside one vendor's product are hard to move when the firm changes vendor |

The last row is the quietest and the most expensive. A firm that has spent two years teaching one vendor's AI what its business means will think hard before replacing that vendor, whatever the price.

## Six questions to ask any AI vendor

Every AI feature that models your business deserves the same six questions. Here is what a good answer and a weak answer sound like.

**1. Where is your model of our business stored?**
Good: "In a format you can read and export, in your own environment."
Weak: "Inside our platform. You can see it in our interface."

**2. Can it use definitions we already maintain elsewhere?**
Good: "Yes. Point us at your definitions and we use them as the source."
Weak: "We generate our own from your data."

**3. When our definition changes, what updates?**
Good: "You change it once and every feature that uses it picks it up."
Weak: "You'd update it in our tool."

**4. Can other AI tools read it?**
Good: "Yes, through an open interface such as MCP or a documented API."
Weak: "It's designed for our own assistant and agents."

**5. How does it handle who may see what?**
Good: "It applies the permissions from each source system at the moment of every question."
Weak: "Admins set access rules in our tool."

**6. If we leave, what do we take with us?**
Good: "Everything: definitions, mappings and the history of changes."
Weak: "Your raw data."

A vendor that gives weak answers is not necessarily a bad choice. It means the definitions you build there belong, in practice, to that vendor.

## The part to keep under your own control

Firms do not need to avoid vendor AI features. They need to keep a small core of business context in their own hands and let those features draw on it.

That core is short:

- **The definitions** of the core objects and terms.
- **The identity map:** which records in which systems refer to the same customer, supplier or product.
- **The decision log:** who decided each definition, when and why.
- **The permission mapping:** which source system's rules decide who may see each piece.

None of these is large. All of them are expensive to rebuild if they end up scattered across five products.

## Where Anvax Fits

Anvax is the context layer for business AI. It keeps a firm's definitions, identity map and decision history in one place, inside the firm's own cloud, applies each source's permissions, and supplies that context to every AI tool the firm uses, including Copilot, ChatGPT, Claude and Anvax's own assistant and agents, so they work from one model of the business instead of building five.

*Buy as many AI tools as you need. Keep one definition of your business.*
