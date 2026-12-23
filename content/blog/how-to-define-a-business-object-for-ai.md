---
title: "How to Define a Business Object for AI: A Worked Example"
description: "A seven-step worked example of defining one business object, a supplier, so AI tools can answer questions about it with the right records and rules."
pubDate: 2026-12-23
tags: ["Enterprise AI", "AI Governance", "GenAI", "Model Risk", "Self-Hosted AI"]
draft: false
---

![Illustration titled "How to Define a Business Object for AI" showing the seven steps of defining a supplier for AI tools](/assets/blog/how-to-define-a-business-object-for-ai.webp)

*Part 2 of 3 in a series on ontology and business AI.*

Ontology projects have a reputation for taking years and producing diagrams nobody uses. Most of that reputation comes from trying to model everything at once.

This post does the opposite. It defines one object, a supplier, for a fictional 600-person manufacturing firm, in seven steps. By the end there is a one-page definition an AI tool can actually work from, and a list of questions it can now answer that it could not before.

The steps work for any object. A supplier makes a good first one because it touches procurement, finance, quality and legal, and because getting it wrong costs real money.

---

### Step 1. Write one sentence

Before any system or diagram, agree on a definition a new employee would understand.

> A supplier is an external organization we have approved to sell us goods or services under our purchasing terms.

This sentence already settles arguments. It excludes companies that quoted but were never approved. It includes a law firm on retainer. It says organization, not person, so a freelancer who works through their own company counts, and one who invoices personally needs a decision.

Write the sentence, then list three things that are *not* suppliers under it. That list is where disagreements surface, early, while they are still cheap.

### Step 2. Find every place it lives

List every system that holds supplier information, and what each one calls it.

| System | What it calls a supplier | What it knows best |
|---|---|---|
| ERP or finance system | Vendor | Bank details, payment terms, invoices paid |
| Procurement tool | Supplier | Approval status, categories, purchase orders |
| Quality system | Approved source | Audit results, defects, corrective actions |
| Contract repository | Counterparty | Signed agreements, renewal dates, liability caps |
| Email and shared drives | Whatever people typed | Negotiations, complaints, the reasons behind decisions |

Five systems, four names, one thing. This table alone explains most of the wrong answers an AI tool gives about suppliers.

### Step 3. Decide what makes two records the same supplier

This is the step most projects skip, and it does the most damage.

Is "Brightline Components Ltd" in finance the same as "Brightline Components (Pune)" in the quality system? Sometimes it is. Sometimes it is a separate legal entity with its own bank account and its own audit history. The firm has to set the rule, for example:

- Same supplier if the company registration number matches.
- Separate suppliers if the legal entities differ, even under one parent, linked through a *belongs to group* relationship.
- One system is the master for the identifier, usually the ERP, and the others map to it.

Without this rule, an AI tool asked "how much did we spend with Brightline last year?" adds up some of the invoices and misses the rest. Nothing in the answer tells you it did.

### Step 4. Choose the properties that matter, and where each one comes from

A supplier record in a large ERP can have two hundred fields. The ontology needs the dozen that people actually ask about, each with a single source of truth.

```
Supplier
  identifier             ERP vendor ID (master)
  legal name             ERP
  registration number    ERP
  status                 procurement tool
  category               procurement tool
  payment terms          ERP
  risk rating            quality system
  last audit date        quality system
  contract renewal date  contract repository
  owner                  procurement tool (the responsible buyer)
```

When two systems disagree, the source of truth wins, and the disagreement becomes a data-quality task instead of a wrong answer.

### Step 5. Map the relationships

Relationships turn records into understanding. For a supplier, the useful ones are usually:

- **supplies** a Part or Service
- **holds** a Contract
- **receives** Purchase Orders
- **sends** Invoices
- **was audited in** an Audit
- **belongs to** a Supplier Group
- **is managed by** a Person

Each relationship is a path a question can follow. "Which suppliers of parts used in Product X failed an audit this year?" walks from product to parts to suppliers to audits. If one link is missing, the question has no answer.

### Step 6. Define the states, and what moves a supplier between them

Suppliers are not static. A useful ontology names the states and the triggers:

**Proposed** → **Approved** → **On hold** → back to **Approved**, or **Offboarded**

Approval by procurement and quality moves a supplier to Approved. A failed audit or an expired certification puts it On hold. A decision by the category owner offboards it. With states defined, an AI tool can tell "we have never used them" apart from "we stopped using them, and here is why."

### Step 7. Write the rules, including who may see what

The last step captures the business rules that apply to the object:

- No purchase order to a supplier that is **On hold**.
- Annual spend above an agreed threshold needs a signed contract.
- Bank details are visible only to finance.
- Audit findings are visible to quality, procurement and the supplier's owner.

The first two let an AI tool warn people before something goes wrong. The last two make sure a buyer asking about a supplier sees the audit summary and never sees the bank account.

---

## What the finished definition looks like

Put together, the seven steps fit on one page: a sentence, a systems map, an identity rule, a dozen properties with sources, seven relationships, four states and a short list of rules. Most firms can draft it in one working session with the four or five people who own those systems, then refine it over a few weeks of real questions.

## What AI can answer now that it could not before

| Question | Without the definition | With it |
|---|---|---|
| How much did we spend with Brightline last year? | A partial total from one system | The full total across linked entities, with the invoices behind it |
| Which suppliers are on hold, and why? | A list of names, if anything | Each supplier with the audit or certification that triggered the hold |
| Which contracts with critical suppliers renew in the next 90 days? | Contracts found by keyword | Contracts linked to suppliers by risk rating and renewal date |
| Can I raise a PO to this supplier? | "I don't have that information" | A clear no, with the reason and the person to contact |

None of these needed a better model. They needed the model to know what a supplier is at this firm.

## Where to go next

Choose your second object by asking which one your staff argue about most. For many firms it is the customer, because sales, finance and service each count customers differently. Part 3 of this series looks at why this kind of modeling, a very old idea, has suddenly become central to AI.

## Where Anvax Fits

Anvax is the context layer for business AI. It helps firms define objects like this one, links the records for each object across the systems they live in, applies each source's permissions, and makes that understanding available to every AI tool the firm uses, inside the firm's own cloud.

*Define one thing properly, and AI can finally answer questions about it.*
