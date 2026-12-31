---
kind: "project"
date: "2026-11"
when: "Nov 2026"
title: "SOCAI: Question to SQL for Small Shops"
url: "https://github.com/linhxm/socai"
tools: ["Qwen3","vLLM","DuckDB","Docker"]
summary: "Ask in everyday Vietnamese, and it writes the **SQL query** that finds the answer in a small shop's messy spreadsheets. The model only writes the query and the database does the arithmetic. It runs fully offline, and stays silent when it is unsure."
---

#### The problem

Small shops keep their books in untidy Excel files and ask questions the way people talk: no accents, slang, typos. This was built for a competition with no internet access and a limit on model size, where a wrong answer cost a point and silence cost nothing.

#### From question to SQL

1. **Load.** The shop's files are cleaned, given proper types and loaded into a DuckDB database.
2. **Look up.** Code works out the time period in the question, matches names typed without accents, and finds the shop rules that apply.
3. **Write.** The model turns the question into one SQL query, guided by solved examples. If the query fails, it sees the error and gets one chance to repair it.
4. **Decide.** Several attempts vote on the answer. When they do not agree, the agent says nothing.

The language model never calculates a number itself.

#### How it got there

- **Hand-written rules** came first. They were rarely wrong, but silent most of the time.
- **A small query language** followed: the model combined ready-made steps such as filter, group and total. This is the version I submitted.
- **SQL** came last. It also works as a second opinion: when it clearly disagrees with the earlier version, the agent stays silent.

Shops in industries it has never seen are still the hard part.
