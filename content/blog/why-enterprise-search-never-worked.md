---
title: "Why Enterprise Search Never Worked, and What Work AI Changes"
description: "Enterprise search failed for five concrete reasons. Work AI fixes some of them and leaves stale content, permissions and ownership exactly as hard as before."
pubDate: 2026-12-03
tags: ["Enterprise AI", "AI Governance", "GenAI", "AI Security"]
draft: false
---

![Diagram contrasting an old keyword search result list with an AI assistant giving one verified, permission-checked answer](/assets/blog/why-enterprise-search-never-worked.webp)

A new associate at an accountancy firm needs the engagement letter template for a charity client. She searches the intranet and gets 40 results. Three of them are engagement letter templates. Two are out of date. One is titled "FINAL v3 (use this one)." She sends a message to her manager instead and has the right link in four minutes.

That is how most firms really search: they ask someone. In Microsoft's 2023 Work Trend Index, a survey of 31,000 people in 31 countries, 62% of respondents said they struggle with too much time spent searching for information in their workday.

Most firms have bought enterprise search at least once. Many are now being sold its successor under a new name: work AI, assistants that answer questions from a firm's own knowledge instead of returning a list of documents. Before buying the next attempt, it is worth being clear about why the last ones fell short.

**Enterprise search did not fail because the technology was weak. It failed because company knowledge is not shaped like the web.**

## Why the Web Worked and the Intranet Did Not

Web search improved because it had enormous amounts of evidence about what mattered. Billions of pages link to each other, and billions of searches show which results people actually choose. A search engine can learn from that.

Inside a firm, there is very little of either. The right engagement letter template might be opened by a dozen people a year. Internal documents rarely link to each other. There is not enough behavior to learn from, so internal search falls back on matching words, and that is exactly where it breaks.

## Five Reasons It Fell Short

**Thin signals.** With few links and few clicks, ranking relies on word matches and dates. The most relevant document is often not the one at the top.

**Different words.** People search for "leave policy." The document is called "Absence Management Procedure v4." Keyword search treats those as unrelated.

**Too many versions.** Drafts, copies and attachments mean the same content exists five times. Search finds all of them and has no way to say which one is current.

**Permissions forced a bad choice.** Search that respected permissions often hid the one document someone needed. Search that ignored them showed people things they should never have seen.

**Documents, not answers.** Even when search worked, the result was a list of files. The employee still had to open five of them and work out the answer.

## What Is Genuinely Different Now

Modern work AI changes several of these at once.

It matches meaning rather than only words, so "leave policy" finds the absence procedure. It reads the passages and writes an answer, with citations to the documents it used. It can draw on several systems in a single answer, such as documents, email, tickets and the CRM. And it can go a step further than answering: agents can draft the reply, prepare the report or propose the update for someone to approve.

For the new associate, that means asking "where is the engagement letter template for charity clients?" and getting one answer, linked to one document, with a note that two older versions exist.

## What Is Exactly the Same

Three things have not changed, and work AI makes each of them more important.

**Stale and duplicate content.** If the assistant finds the out-of-date template, it now gives a fluent, confident answer from it. Bad content used to produce bad search results that people learned to distrust. It now produces convincing answers.

**Permissions.** An assistant can summarize ten documents in a paragraph. If permissions are wrong, it summarizes ten documents a person should never have seen.

**Ownership.** Someone has to own each source and each connection, or quality drifts within months.

## One Assistant Was the Old Plan

There is a newer problem that old enterprise search never had to deal with. Most firms now use several AI assistants at once: Copilot inside Office, ChatGPT or Claude for drafting and analysis, and AI features built into the CRM, the service desk and the document system.

Each of them sees a slice of the company. The Office assistant sees mail and files. The chat assistant sees whatever someone pastes into it. The CRM's assistant sees the CRM. Ask all three the same question about a client and you can get three different answers, each correct for what it could see.

That changes what is worth investing in. The chat window is the part that keeps changing, and most employees will use whichever one is in front of them. What lasts is the context underneath: the firm's systems connected once, kept current, checked against each person's permissions, cited, and recorded. If that context is right, every assistant gets better. If it is fragmented, every new assistant adds another inconsistent copy.

## Five Questions Before the Next Attempt

1. **Real questions.** How does the tool perform on 20 of our own questions, over our real sources rather than a demo set?
2. **Freshness.** How does it handle duplicates, superseded versions and deleted documents?
3. **Permissions.** Are permissions checked against each source system at the moment of every question?
4. **Sources.** Does every answer cite the passages it used, with a link to each?
5. **Reuse.** Can the same company context serve the other AI tools we use, or is it locked inside one interface?

## A Test Worth Running First

Before choosing anything, ask five people in different teams to send you the last three things they had to ask a colleague to find. That list of 15 questions is a better evaluation set than any vendor's. Run it through the tools you already have. Note which questions fail, and why: the content was missing, stale, duplicated, hidden by permissions, or spread across systems no single tool could see.

The pattern in those failures tells you whether the problem is the interface or the context. In most firms, it is the context.

## Where Anvax Fits

Anvax is the context layer for business AI. Today it connects a firm's systems inside its own cloud, checks each user's permissions at the moment of every question, cites the sources behind every answer, and records every interaction. Next, we are extending that same governed context to the AI tools firms already use, such as Copilot, ChatGPT and Claude, so every assistant answers from the same company knowledge under the same rules.

*The interface will keep changing. The context is what the firm keeps.*
