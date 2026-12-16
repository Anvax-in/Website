---
title: "Where Does Company Knowledge Actually Live? A Field Guide"
description: "A field guide to the five kinds of company knowledge, where each one lives, how AI tools reach it, and the usual way each one breaks."
pubDate: 2026-12-16
tags: ["Enterprise AI", "AI Governance", "GenAI", "Model Risk", "Self-Hosted AI"]
draft: false
---

![Illustration titled "Where Does Company Knowledge Actually Live?" showing five kinds of knowledge, written, recorded, relational, decision and tacit, ordered from easiest to hardest for AI to reach](/assets/blog/where-company-knowledge-lives.webp)

*Part 2 of 3 in a series on LLM intelligence, enterprise knowledge and enterprise intelligence.*

Ask an IT head where the company's knowledge lives and you will usually get a list of systems. SharePoint or Google Drive. The CRM. The finance system. The service desk. Email and Teams or Slack.

The list is accurate. It is also the reason so many AI projects disappoint, because it sorts knowledge by where it is stored instead of by what form it takes. Two documents in the same SharePoint site can hold completely different kinds of knowledge, and an AI tool reaches them in completely different ways.

This field guide sorts company knowledge into five kinds. For each one: where it lives, how an AI tool can reach it, and the usual way it breaks.

## The five kinds

### 1. Written knowledge

**Lives in:** file shares, document systems, mailboxes, chat threads.
**AI reaches it through:** search over an index of documents.
**Breaks when:** the index holds three versions of the same policy, or copies a document's access list once and never updates it.

This is the largest and most visible kind, and the one nearly every AI tool is built for. It is also the noisiest. A typical file share holds drafts, duplicates and superseded versions side by side with the current one, and nothing marks which is which.

### 2. Recorded knowledge

**Lives in:** systems of record such as the CRM, ERP or finance system, service desk, project tool and HR system.
**AI reaches it through:** live lookups, or synced copies of the records.
**Breaks when:** each system calls the same customer something different.

Recorded knowledge is precise and usually current. It is the source of truth for numbers. Its weakness is that every system was set up by a different team at a different time, so "Acme Ltd" in the CRM, "ACME LIMITED (UK)" in finance and "acme-uk" in the service desk can all be one company that no system knows is the same.

### 3. Relational knowledge

**Lives in:** nowhere in particular. Each system holds a piece.
**AI reaches it through:** rarely, at all.
**Breaks when:** a question spans two or more systems.

This client has these contracts, those orders, these open tickets and this account manager. That web of connections is what experienced staff carry in their heads and what most questions at work actually depend on. Ask an AI tool which clients renewing next quarter also have open complaints, and the answer needs at least three systems to agree on who the clients are.

### 4. Decision knowledge

**Lives in:** email threads, meeting notes, approval workflows, occasionally a ticket comment.
**AI reaches it through:** search, if the reason was ever written down.
**Breaks when:** the record shows what was decided but not why.

A finance system shows that a client pays on 90-day terms. It does not show that the terms were agreed after a delivery failure in 2023, as part of keeping the account. An AI tool that sees the terms and not the reason will treat an exception as an error.

### 5. Tacit knowledge

**Lives in:** people's heads.
**AI reaches it through:** nothing, until someone captures it.
**Breaks when:** the person changes role or leaves.

Who really decides at a client. Which workaround fixes the month-end export. Which customer needs a phone call rather than an email. The philosopher Michael Polanyi described it in 1966: we know more than we can tell.

## How big is the fifth kind?

Bigger than most leaders assume.

**42%**

That is the share of institutional knowledge found to be unique to the individual who held it, in Panopto's Workplace Knowledge and Productivity Report, a survey of more than 1,000 US workers carried out with YouGov. The same study found employees spent an average of 5.3 hours a week waiting for information from colleagues or recreating knowledge that already existed.

One survey, one country, and your firm's numbers will differ. The pattern travels. A large part of what a firm knows walks out when people do, and a large part of every week goes on finding what someone else already knows.

## What the gap looks like in practice

A senior account manager at a 700-person distribution company resigns. Her handover notes for 30 clients are good: contacts, contract dates, open orders.

They leave out three things. Why the largest client was given extended payment terms. Which of the client's managers quietly decides everything. That the client nearly left last spring over a delivery problem, fixed with a personal phone call.

Six months on, a colleague asks the company's AI assistant whether that client's payment terms can be tightened. The assistant finds the contract and the payment history. Both are written and recorded knowledge, both are accurate, and both point to yes.

Everything that pointed to no was decision knowledge and tacit knowledge. None of it was anywhere the assistant could look.

## Knowledge goes stale

Company knowledge is not a library. It changes every day: policies are revised, clients are renamed after acquisitions, prices move, people switch teams. Each change quietly makes something already stored out of date.

So the useful question is never only what the organization knows. It is what it knows now, and which version is true. An AI tool answering from last year's price list is not missing knowledge. It is using the wrong knowledge with confidence.

## Three habits that move knowledge up the list

The kinds near the top of this guide are the easiest for AI to use. The kinds near the bottom are the most valuable. Firms that get the most from AI make a habit of moving knowledge upward.

1. **Write the reason next to the decision.** Two lines on why an exception, discount or change was approved, saved with the client or project record, turns decision knowledge into written knowledge.
2. **Ask "why" in every handover.** Contacts and dates are not enough. Add: what nearly went wrong, who actually decides, and what you would warn your replacement about.
3. **Give each client one identity.** A shared client ID, or a maintained mapping, so the CRM, finance and the service desk agree on who is who. This turns recorded knowledge into relational knowledge.

None of these needs new software.

## Worksheet: map one decision

Pick one decision your firm made in the last six months, such as a pricing exception, a supplier change or a client escalation. Try to rebuild it from your systems alone, without asking anyone. Fill in one row per piece of the story.

| Piece of the story | Where you found it | Kind (1 to 5) | Did you have to ask a person? |
|---|---|---|---|
| What was decided | | | |
| Who decided | | | |
| Why it was decided | | | |
| What it changed in the records | | | |
| Who else needed to know | | | |

Most firms find the first and fourth rows easy, the third row hard, and at least one row that only a person could fill. That last row is the part of your firm's knowledge no AI tool can reach today.

## Where Anvax Fits

Anvax is the context layer for business AI. It remembers what your firm has written across documents, email and tickets, connects the records in your systems so the same client, contract or project is recognized wherever it appears, and keeps each source's permissions intact. Every AI tool your staff use then draws on the same current knowledge, under the same rules, inside your own cloud.

*An organization's knowledge is only as useful as the part its people, and its AI, can actually reach.*