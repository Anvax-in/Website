---
title: "Why Your AI Gives Last Month's Answer"
description: "AI assistants answer from their own copy of your documents, made earlier. Here is where that copy goes stale, and a test to measure the delay."
pubDate: 2026-12-10
tags: ["Enterprise AI", "AI Governance", "AI Security", "GenAI"]
draft: false
---

![Diagram showing a parental leave policy updated to 16 weeks while the AI's indexed copy still answers 12 weeks](/assets/blog/why-your-ai-gives-last-months-answer.webp)

On Monday morning, HR publishes an updated parental leave policy. The new version extends paid leave from 12 weeks to 16. On Wednesday, an employee asks the firm's AI assistant how much paid parental leave she is entitled to. The answer says 12 weeks, cites the policy, and links to it. When she clicks the link, the document says 16.

Nothing was hacked and nothing crashed. The assistant answered from a version of the document it had read before Monday. This is one of the most common and least discussed failures in work AI: answers that were right once and have not caught up.

**An AI assistant does not read your documents when you ask a question. It reads its own copy of them, made earlier.**

## The life of a document inside an AI system

To see where answers go stale, follow one document through its life.

**Created.** A new document is saved in SharePoint, Google Drive or a document system. The AI system does not see it yet.

**Indexed.** A connector finds the document, reads it, splits it into passages and stores them in a search index, often as vectors as well as text. From this point, the assistant can answer from it.

**Edited.** Someone changes the document. The original still exists in the index until the connector notices the change and reprocesses it.

**Superseded.** A new version is created as a separate file, and the old one is left where it was. To the AI, both are valid documents, and the old one may match the question better.

**Permissions changed.** Someone is removed from a folder. The index may still hold the old permission list until the connector checks again.

**Deleted.** The file is removed. Its passages, and any saved answers built from them, may stay in the index until the deletion is picked up. We covered this case in detail in an earlier piece on deleting documents from AI systems.

At every step after the first, there is a gap between what the source system says now and what the AI's copy says.

## Where the gap comes from

**Sync schedules.** Many connectors check for changes on a schedule: every few minutes, every hour, or once a night. Large sources are often fully rescanned less often than they are checked for changes.

**Change detection that misses things.** Some systems report changes reliably. Others report only certain kinds of change, or report them late. A connector that relies on modified dates can miss a file that was moved or renamed.

**Versions as separate files.** "Policy v3 FINAL" and "Policy v4" are different documents to any search system. Without a rule about which one is current, both stay searchable.

**Caches and saved answers.** Some systems cache answers to common questions to save time and cost. A cached answer can outlive the document it came from.

**Permission updates on a different clock.** Content and permissions are often synced separately. An index can have the new document and the old permission list, or the other way round.

## What should happen, and what often happens

| What changed | What should happen | What often happens |
|---|---|---|
| Document edited | New passages replace old ones within minutes | Old passages answer until the next scheduled sync |
| New version saved as a new file | Old version is marked superseded or excluded | Both versions stay searchable |
| Person removed from a folder | They stop getting answers from it at once | They keep getting answers until permissions resync |
| Document deleted | Passages and any saved answers built from it are removed | Passages linger, and cached answers can outlive the file |
| Whole site reorganized | Index follows the new structure | Moved files are missed or duplicated |

## Why this matters more with AI than it did with search

Old search returned a list of documents, and the user opened them. A stale result was visible, because the document had an old date. AI assistants summarize. A stale answer arrives as a fluent paragraph with a citation, and most people do not click the citation. The same gap that was a minor annoyance in search becomes a confident wrong answer in work AI.

Permissions make it more serious. If someone is moved off a confidential project on Monday and the AI keeps answering their questions from that project's files until Thursday, the firm has a three-day leak that nobody will see in a normal access review.

## A test you can run this week

Pick a document that people ask about, such as a policy or a price list. Change one fact in it that is easy to check. Then ask your AI tool about that fact immediately, after an hour, the next morning and after two days, using different wording each time. Note when the answer changes, and whether it ever cites the old version.

Then repeat the test for permissions. Remove a test user's access to a folder and have them ask a question only that folder can answer. Note how long it takes before the answer stops.

Those two numbers, the content delay and the permission delay, tell you more about how far to trust your AI tool than any feature list.

## Five questions for your AI vendor

1. **Sync** - How often does each connector check for changes, and how often does it fully rescan?
2. **Versions** - How does the system decide which version of a document is current?
3. **Permissions** - Are permissions checked against the source system at the moment of each question, or from a stored copy?
4. **Caches** - Are answers cached, and what clears them when a source document changes?
5. **Proof** - Can you show us, for any answer, which version of which document it used?

## Where Anvax Fits

Anvax is the context layer for business AI. It keeps a firm's connected sources in sync, checks each user's permissions at the moment of every question rather than relying only on a stored copy, and cites the exact documents behind every answer, so an outdated answer can be traced to the version it came from. Every answer is recorded, which makes the content and permission delays measurable instead of a matter of trust.

*An answer is only as current as the last time the AI looked.*
