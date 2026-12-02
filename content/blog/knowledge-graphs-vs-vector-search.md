---
title: "Knowledge Graphs vs Vector Search: When Each One Wins"
description: "Knowledge graphs and vector search handle different kinds of enterprise questions. Learn when each retrieval method wins, what permissions mean for a graph, and how to test your own AI setup."
pubDate: 2026-12-02
tags: ["Enterprise AI", "AI Governance", "GenAI", "AI Security"]
draft: false
---

![A diagram comparing knowledge graph traversal and vector similarity search for enterprise AI retrieval](/assets/blog/knowledge-graphs-vs-vector-search.webp)

A project director at an engineering consultancy asks the firm's AI assistant two questions on the same afternoon.

The first: what does our design standard say about minimum concrete cover for basement walls? The answer is exact, quotes the clause, and links to the right version of the standard.

The second: which of our current projects use a supplier that was flagged in last quarter's quality review, and who leads each one? The answer looks just as confident. It is wrong. Two projects are missing, and one is included only because a meeting note mentioned the supplier in passing.

The assistant did not get worse between the two questions. The questions were different kinds of question.

**The first asks what a document says. The second asks how things are connected. They need different machinery.**

## How Vector Search Finds Things

Most AI assistants at work use vector search. Documents are split into passages. Each passage is converted into a vector, a long list of numbers that captures what it means. When someone asks a question, the question is converted the same way, and the system returns the passages whose meaning is closest. The model then writes an answer from those passages.

This is powerful for a large share of everyday questions. It finds the right passage even when the question uses different words, so "contractor notice period" finds a clause titled "Termination of Engagement." It works on messy content nobody has labeled, such as emails, meeting notes and reports. It can be set up quickly, because it needs no model of the business in advance.

Its limits come from the same design. It returns the handful of passages most similar to the question, and the answer can only be as good as those passages.

## Four Kinds of Questions It Gets Wrong

**Questions that need connecting.** The supplier question needs the quality review, the purchase orders, the project list and the staffing records to be joined together. No single passage contains the answer. Microsoft Research, which developed an approach called GraphRAG, describes this directly: baseline retrieval struggles to connect the dots when an answer requires bringing together separate pieces of information through what they have in common.

**Questions about the whole collection.** "What are the main themes in last year's client complaints?" is not answered by the five most similar passages. It needs a view of everything. Microsoft's researchers found that on these global questions over large datasets, a graph-based approach produced substantially more comprehensive and diverse answers than a conventional retrieval baseline.

**Exact identifiers.** Project codes, part numbers, invoice IDs and client names are things where similar in meaning is not good enough. INV-20431 and INV-20413 look almost the same to a vector. This is why good systems combine vector search with traditional keyword search.

**Counting and filtering.** "How many projects ran over budget in the third quarter?" is a question for the system that holds project budgets, not a similarity search. Search can find passages that mention overruns. It cannot reliably count them.

## What a Knowledge Graph Adds

A knowledge graph stores the things a business cares about as nodes, and the relationships between them as links. Project, supplier, quality finding, engineer and client are nodes. "Uses," "flagged in," "leads" and "delivered for" are links.

With that structure, the supplier question becomes a walk through the graph: start at the flagged supplier, follow "used by" to projects, keep the ones still active, follow "led by" to the engineers. Each step is explicit, so the answer is complete and can be checked.

Graphs can be built by people defining entities and relationships, by pulling structured records from systems such as the CRM and project tools, or by using a language model to extract entities and relationships from documents. GraphRAG takes the last route. It is fast to start, and it also introduces errors that someone has to catch, because the model will sometimes link the wrong things or miss a link entirely.

## Matching the Question to the Machinery

| Question type | Example | Best handled by |
|---|---|---|
| Lookup | What is our notice period for contractors? | Vector search plus keyword search |
| Exact identifier | Find everything about invoice INV-20431 | Keyword search |
| Connecting | Which active projects use a flagged supplier, and who leads them? | Knowledge graph |
| Whole collection | What are the main themes in last year's complaints? | Graph-based summaries over the collection |
| Counting | How many projects ran over budget in Q3? | The system that holds the data |

Most firms find that lookups make up the majority of everyday questions, and that the questions leaders care most about sit in the connecting, whole-collection and counting rows.

## The Part Most Graph Projects Miss

Graph projects usually plan for building the graph and underestimate two other costs.

The first is freshness. Every new document, renamed client, finished project and staff move has to flow into the graph. A graph that was accurate in March gives confidently wrong answers by June.

The second, and the one most often missed, is permissions. In a document system, permissions sit on documents: you can open this file or you cannot. A graph adds something new, which is relationships between things. A relationship can reveal information even when every document behind it is hidden. If the graph links two companies through a confidential acquisition, a user who cannot open a single deal document has still learned that the deal exists.

Permissions therefore have to apply to relationships as well as documents. A link should only be visible to someone who could see the evidence it was drawn from.

## How To Test Your Own Setup

Collect 20 questions people at your firm actually ask, in their own words. Sort them into the five rows of the table above. Run each one through your current AI tool and mark the answer right, partly right or wrong, checking against the source systems rather than against how confident the answer sounds.

Then look at the results by row, not in total. If lookups are mostly right and connecting questions are mostly wrong, the model is fine and the retrieval is the limit. If exact identifiers fail, keyword search is missing. If counting questions come back with confident numbers, the tool is answering a database question with a search engine.

That one exercise tells a firm more about what it needs than any product demo.

## Where Anvax Fits

Anvax is the context layer for business AI. Today it combines keyword and meaning-based search across a firm's connected systems, checks each user's permissions at the moment of every question, and cites the passages behind every answer, so a team can see whether a weak answer came from the search or from the model. Entity records and the relationships between them, with permissions that apply to the links as well as the documents, are the next layer we are building.

*Similar is not the same as connected.*
