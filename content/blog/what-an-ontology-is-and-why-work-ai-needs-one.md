---
title: "What an Ontology Is, and Why Work AI Needs One"
description: "Why one AI assistant gives three different answers to the same business question, and how a small ontology built in four weeks fixes it."
pubDate: 2026-12-01
tags: ["Enterprise AI", "AI Governance", "Model Risk", "Compliance", "GenAI"]
draft: false
---

![Diagram showing three differently defined "Client" records from separate systems converging into one unified, verified client entity, linked to document, policy and claim icons](/assets/blog/what-an-ontology-is-and-why-work-ai-needs-one.webp)

On a Monday morning, the operations director of a 600-person insurance broker asks the firm's new AI assistant a simple question: how many clients renewed with us this year? The answer comes back in seconds, with a number and three cited sources. On Tuesday, a colleague asks the same thing in different words and gets a different number. On Wednesday, finance pulls a third number from the billing system for the board pack.

Nobody made a mistake. Each answer was correct for one meaning of the word "client." The assistant had no way of knowing which meaning the director had in mind, because the firm had never written it down.

**AI rarely struggles with a firm's words. It struggles with what those words mean.**

## Three Systems, Three Meanings

Look closely at almost any firm and the same word means different things in different places.

In the CRM, a client is any company someone has had a conversation with, including prospects who never signed. In the billing system, a client is anyone who has paid an invoice in the last three years. In the policy system, the client is the named insured on a policy, which is often a subsidiary of the company that appears in the CRM.

"Renewed" has the same problem. To an account executive, a renewal means the client stayed with the firm. To the placement team, it means the policy renewed with the same carrier. A client who stayed with the firm but moved carrier counts as a renewal to one team and a loss to the other.

People cope with this without noticing. They know which system they are looking at and which meaning applies there. An AI assistant has no such sense. It reads the passages closest to the question and builds an answer from whichever meaning those passages happen to use.

## What an Ontology Actually Is

An ontology is an agreed description of the things a business cares about, what each of them is, and how they relate to each other. A useful way to think of it is a dictionary and a grammar for the business: the dictionary says what each term means, and the grammar says how the terms fit together.

For the broker above, a small ontology might say this. A client is a company with at least one active policy placed by the firm. A client holds one or more policies. Each policy is placed with exactly one carrier and has one renewal date. A claim is always made under a policy. An account executive manages a client, and a placement broker manages a policy.

Three related terms tend to get mixed up, so it is worth separating them.

**A taxonomy** sorts things into categories, like a folder tree: commercial, personal, specialty. It says where something belongs, not how it relates to anything else.

**An ontology** defines the types of things and the rules between them. A claim is made under a policy. A policy has one carrier. A client must hold at least one active policy.

**A knowledge graph** is the actual data arranged according to the ontology: Acme Ltd holds policy 4471, placed with a named carrier, renewing on March 1, with one open claim and a named account executive.

The ontology is the agreement. The knowledge graph is the firm's data filled in according to that agreement.

## Why Search Alone Cannot Close the Gap

Most AI assistants at work find information by searching for passages that read like the question. That works very well when the answer is written down in one place. "What does our travel policy say about hotel limits?" has an answer in a document, and search will find it even if the words differ.

The director's question is different. "How many clients renewed this year?" is not answered by any one passage. It needs a definition of client, a definition of renewed, a link between the CRM record and the policy record for the same company, and a count. Search can return passages that mention clients and renewals. It cannot decide what those words mean or reconcile three systems that disagree.

Harder questions make the gap obvious. "Which clients renewing in the first quarter had a claim over 50,000 with a carrier that has since stopped writing that kind of risk?" Answering that means following relationships between clients, policies, claims and carriers across several systems.

Google faced the same shift in web search more than a decade ago. When it launched its Knowledge Graph in May 2012, it described the change as understanding real-world entities and their relationships: "things, not strings." Work AI is now at the same point inside firms.

## What Finance Learned the Hard Way

Financial services ran into this problem at a scale few industries have. FIBO, the Financial Industry Business Ontology maintained by the EDM Council, grew out of the 2008 financial crisis, when firms and regulators found they could not reliably compare or combine data because the same terms meant different things in different places. The EDM Council's own illustration is that "counterparty," "client" and "customer" can mean different things across the systems of a single institution.

FIBO is now an open standard, published in machine-readable form and reviewed every quarter by ontologists and subject matter experts. Most firms will never need anything that formal. The lesson still applies to every firm that wants AI to answer questions about its business: the shared meaning has to exist before the data can be compared, and someone has to own it after that.

## Building a Small One in Four Weeks

An enterprise-wide ontology project can run for years before it helps anyone. A small one, built around one workflow, can be useful within a month.

**Week one: pick a workflow and list its questions.** Choose one area where people ask the same questions repeatedly, such as renewals, client onboarding or month-end reporting. Collect 20 real questions people ask about it, in their own words.

**Week two: name the things and define them.** From those questions, list the 10 to 20 things they are about: client, policy, carrier, renewal, claim, account executive. Write one plain sentence defining each, and note where systems currently disagree.

**Week three: choose a system of record and link identifiers.** Decide which system is the source of truth for each thing: the CRM for clients, the policy system for policies, billing for revenue. Then work out how the same company is matched across systems, whether by a shared ID, a registration number or a maintained mapping.

**Week four: test and assign an owner.** Run the 20 questions through your AI tool and check the answers against the definitions. Where they differ, decide whether the definition, the data or the tool needs to change. Then give the ontology a named owner, because the business will change and the definitions must change with it.

## What Usually Goes Wrong

The most common failure is scope. Trying to model the whole firm first produces a long document nobody uses. A second is ownership: when IT writes business definitions alone, the people who use the words every day do not recognize them. A third is mistaking a folder structure for an ontology. Categories say where documents live, not how the things in them relate. The last is waiting for a perfect model before using AI at all. Search over documents is useful now, and structure makes it better over time.

## A Test You Can Run This Week

Pick the five words that matter most to how your firm measures itself. For a broker that might be client, active, renewal, premium and loss. For a consultancy it might be client, project, utilization, margin and pipeline.

Ask your AI tool to explain what each word means at your firm, based on your own documents. Then ask one counting question that depends on two of those words, such as how many active clients have more than one open project. Take the same question to the people who own the numbers in operations and finance.

Every place where the AI, operations and finance disagree is the first entry in your ontology.

## Where Anvax Fits

Anvax is the context layer for business AI. Today it connects the systems where a firm's knowledge lives, checks each user's permissions at the moment of every question, and cites the documents behind every answer. That makes disagreements between systems visible in the sources, so a firm can see where its meanings split and decide which one wins. Modeling how the business fits together, its clients, contracts, owners and the links between them, is the next layer we are building on top.

*An AI can only be as precise as the words a firm has agreed on.*
