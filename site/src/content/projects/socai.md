---
kind: "project"
date: "2026-11"
when: "Nov 2026"
title: "SOCAI: AI Assistant for Small-Shop Sales Data"
url: "https://github.com/linhxm/socai"
tools: ["Qwen3","vLLM","DuckDB","Docker"]
summary: "An offline agent that answers everyday Vietnamese questions about the messy spreadsheets of small shops. The model writes the query, code does the arithmetic, and the agent stays silent when unsure, because a wrong answer costs a point. Its score on held-out training shops went from 0.222 to **0.715**."
---

#### The problem

Small shops keep their books in untidy Excel files and ask questions the way people talk: no accents, slang, typos. The competition gave +1 for a right answer, −1 for a wrong one and 0 for silence, with no internet and a model of at most 15B parameters.

#### The rule behind every version

The language model never calculates a number. It describes what to compute; code reads the files, runs the plan and formats the answer. The agent answers only when it is confident enough.

#### How it got there

- **Version 1** matched questions with hand-written rules. Rarely wrong, but silent most of the time.
- **Version 2** lets the model compose a typed query, guided by eight solved examples similar to the question. Several attempts vote.
- **Version 4** rebuilt everything in six layers and did worse on new shops, so I stopped it.
- **Version 5** writes SQL on DuckDB. Weaker alone, it turned out to be a good checker for version 2: of the 28 answers it vetoed, 21 were wrong.

#### Results

| Test | Score |
|---|---|
| Held-out training shops, first version | 0.222 |
| Held-out training shops, version 2 | **0.715** |
| Public shops in new industries, version 2 | 0.238 |
| Public shops, version 2 checked by version 5 | 0.294 |

New industries remain much harder than shops similar to the training data.
