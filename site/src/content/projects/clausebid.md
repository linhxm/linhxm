---
kind: "project"
date: "2026-12"
when: "Dec 2026"
title: "ClauseBid: AI Assistant for Tender Bidding"
url: "https://github.com/linhxm/ClauseBid"
tools: ["Python","FastAPI","PyMuPDF","ONNX Runtime"]
summary: "One missing phrase in a bid bond can disqualify a contractor. ClauseBid finds tenders, reads what they require and checks the bid before it is sent: the model suggests, fixed rules decide, and every finding sits next to the original page. It caught **64 of 74 real errors** reported in the press. Built by two people for the VNPT AI Hackathon."
---

#### The problem

A bid can be rejected over a line of text rather than the price. In one case reported by the Vietnamese press, a joint venture lost a VND 90.22 billion tender because two words were missing from its bid bond. A bid bond cannot be corrected after bidding closes.

#### How it works

1. **Find** tenders that fit the company, from listings that refresh every day.
2. **Understand** what each tender requires, with the source page beside every requirement.
3. **Prepare** the price, the bank letters and the bid documents.
4. **Check** everything in the same four rounds the evaluators use.

The model only nominates findings. Fixed rules, tied to the law in force on the day the tender was issued, make the conclusion. When a law changes, the rules that depend on it lock until someone reviews them.

#### Results

| Test | Result |
|---|---|
| Real errors reported by the Bidding Newspaper, held-out set | 64 of 74 |
| Requirements extracted from 7 real documents, 845 pages | 70 of 71 |
| Errors planted in 16 sample bid bonds | 1,671 reported: 1,622 flagged automatically, 49 passed to a person |
| Violations in new wording, rules only, then with a local model | 0 of 16, then 15 of 16 |
| Valid sentences wrongly flagged with the local model | 4 of 16 |

The 15 of 16 includes "uncertain" warnings; 3 of 16 passed the strict verification gate. We wrote those test sentences ourselves. Built with Nguyễn Minh Nhật.
