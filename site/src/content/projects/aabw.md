---
kind: "project"
date: "2026-07"
when: "Jul 2026"
title: "AABW: AI Agents for Anti-Money-Laundering"
award: "Judges’ Choice, Agentic AI Build Week by AWS"
url: "https://github.com/AABW-SixPillars/AABW_Full_Architecture"
tools: ["Amazon Bedrock","XGBoost","SageMaker","Step Functions"]
summary: "A model scores every bank transaction as it arrives. AI agents investigate only the suspicious ones, against FATF rules and Vietnamese law, and a human analyst approves each case. **I designed the architecture and set up each part on AWS.**"
---

#### The problem

Banks have to review far more alerts than their analysts can read. This system, built by the SixPillars team in a build week, spends expensive AI only where it is needed and leaves the decision to a person.

#### My part

I designed the architecture and set up each part on AWS: the transaction stream and the scoring model, the agents and the workflow that runs them, the document index they search, and the service behind the analyst's dashboard.

#### Three tiers

1. **Score.** Transactions stream in through Kinesis. An XGBoost model on SageMaker puts each one in a low, medium or high risk band. Low-risk ones that break no clear rule stop here.
2. **Investigate.** An orchestrator agent on Amazon Bedrock works with three others: customer identity, transaction network and sanctions. Relevant law and known laundering patterns are retrieved from a document index, and the evidence is gathered into one case file.
3. **Decide.** The case waits until an analyst reviews it on a dashboard that shows the evidence, the legal basis and what is still missing.

#### Design choices

Step Functions runs the investigation and stays paused until the analyst answers. The recommendation comes from fixed guardrails in code. If the agents are unavailable, the rule-based path still completes the case file.
