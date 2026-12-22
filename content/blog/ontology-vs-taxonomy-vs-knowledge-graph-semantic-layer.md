---
title: "Ontology vs Taxonomy vs Knowledge Graph vs Semantic Layer: What Is the Difference?"
description: "Ontology, taxonomy, knowledge graph and semantic layer aren't interchangeable — the difference decides what AI can actually answer about your business."
pubDate: 2026-12-22
tags: ["Enterprise AI", "AI Governance", "GenAI", "Model Risk", "Compliance"]
draft: false
---

![Four cards for taxonomy, ontology, knowledge graph and semantic layer, each defined and converging into a single answer: what your AI can actually answer](/assets/blog/ontology-vs-taxonomy-vs-knowledge-graph-semantic-layer.webp)

# Ontology vs Taxonomy vs Knowledge Graph vs Semantic Layer: What Is the Difference?

*Part 1 of 3 in a series on ontology and business AI.*

Four terms turn up in almost every conversation about AI that understands a business. Vendors use them loosely, sometimes interchangeably, and buyers nod along. They are not the same thing, and the difference decides what an AI tool can and cannot answer.

The clearest way to see it is to take one ordinary business fact and look at it through each lens in turn.

Here is the fact:

> Kestrel Logistics renewed its three-year contract with us on March 1, with a 4% discount approved by the CFO.

## Lens 1: the taxonomy

A taxonomy is a classification. It sorts things into categories, usually in a hierarchy, so that people and software file and find them the same way every time.

Applied to the sentence, a taxonomy can say:
- Kestrel Logistics is a **Customer** in the **Logistics** segment.
- The document is a **Contract**, subtype **Renewal**.

That is useful. It is how a document system knows which folder a file belongs in, and how a search filter offers "Contracts > Renewals." What a taxonomy cannot say is how those things relate. It knows Kestrel is a customer and that a renewal is a kind of contract. It does not know that this renewal belongs to Kestrel.

## Lens 2: the ontology

An ontology defines the kinds of things in a domain, the properties they have, the relationships between them and the rules those relationships follow. The computer scientist Tom Gruber gave the definition most people still quote, in 1993: an ontology is an explicit specification of a conceptualization. In plainer words, it is your business's vocabulary, written down precisely enough for software to use.

Applied to the sentence, an ontology says:
- A **Customer** *holds* one or more **Contracts**.
- A **Contract** has a *start date*, a *term* and a *discount*.
- A **Discount** above a set threshold *requires approval by* a **Person** with a named **Role**.
- A **Renewal** *replaces* an earlier **Contract**.

Notice what is missing: Kestrel. An ontology describes the shape of the business, not the individual facts. It is the blueprint, not the building.

## Lens 3: the knowledge graph

A knowledge graph is the blueprint filled in. It stores the actual entities and the actual connections between them, usually following an ontology.

Applied to the sentence, the knowledge graph holds:

| Thing | Relationship | Thing |
|---|---|---|
| Kestrel Logistics | holds | Contract C-2027-014 |
| Contract C-2027-014 | replaces | Contract C-2024-031 |
| Contract C-2027-014 | has discount | 4% |
| The 4% discount | approved by | the CFO |

Now a question like "which customers renewed with a discount above 3% this year, and who approved each one?" has a direct path to an answer. Google brought the idea to the mainstream in 2012, when it launched its own Knowledge Graph with the line "things, not strings": search that understands entities and how they connect, rather than only matching words.

## Lens 4: the semantic layer

A semantic layer sits between raw data and the people and tools that query it. It defines business metrics and terms once, such as revenue, active customer and discount rate, and maps them onto the underlying tables. Every report and every tool then calculates them the same way.

Applied to the sentence, a semantic layer makes sure "discount" means the same thing whether finance, sales or an AI assistant asks about it, and that "active customer" includes Kestrel because its contract is current.

Semantic layers grew up in business intelligence, which is why they are strongest on numbers. They tend to be weaker on documents, decisions and relationships that never reach a data warehouse.

## Side by side

| | Taxonomy | Ontology | Knowledge graph | Semantic layer |
|---|---|---|---|---|
| Answers | What kind of thing is this? | What kinds of things exist, and how can they relate? | What is actually connected to what? | What does this metric or term mean, every time? |
| Holds | Categories | Types, properties, relationships, rules | Real entities and real links | Metric and term definitions mapped to data |
| Usual home | Document systems, product catalogs | Modeling tools, data platforms | Graph databases | BI and data platforms |
| Weak spot | No relationships | No actual data on its own | Only as good as its ontology and sources | Mostly numbers in the warehouse |

## Why the difference matters for AI

Most AI tools at work today search text. They can find the contract that mentions Kestrel. They struggle when the answer sits in the connections: which renewals carried discounts, who approved them, which of those customers also have open complaints.

Research gives a sense of the size of the gap. In a 2023 benchmark from data.world, GPT-4 answered business questions over an insurance company's SQL database correctly 16% of the time with zero-shot prompting. When the same questions were asked over a knowledge graph built on an ontology of that database, accuracy rose to 54%.

It is one study, by a company that sells knowledge graph software, using a 2023 model. The direction is still hard to ignore. Giving the model the structure of the business, not just its raw tables, more than tripled the share of correct answers.

## Which one does a firm need?

Most firms do not need all four on day one, and none of them is a product you buy and switch on. A practical order:

1. **Define the ontology for a handful of core objects**, such as customer, contract, project and supplier. It is small, it is mostly decisions rather than technology, and everything else depends on it.
2. **Fill it in from the systems you already have.** That gives you a knowledge graph for those objects.
3. **Keep the document taxonomy you already use**, and map it to the ontology rather than replacing it.
4. **Point the semantic layer at the same definitions**, so the numbers on your dashboards and the answers from your AI agree.

Part 2 of this series walks through step 1 for a single object, from start to finish.

## Where Anvax Fits

Anvax is the context layer for business AI. It builds an understanding of how a firm's customers, contracts, people and processes connect, from the systems and documents the firm already has, and keeps each source's permissions. That understanding runs inside the firm's own cloud and is shared by every AI tool the firm uses, including Copilot, ChatGPT, Claude and Anvax's own assistant.

*A taxonomy sorts your business. An ontology explains it. AI needs the explanation.*
