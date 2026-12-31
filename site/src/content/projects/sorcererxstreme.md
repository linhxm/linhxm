---
kind: "project"
date: "2025-10"
when: "2025"
title: "SorcererXStreme AI"
award: "Top 10 best teams, AWS First Cloud Journey"
url: "https://github.com/linhxm/SorcererXStreme-AI"
tools: ["Amazon Bedrock","Pinecone","AWS Lambda","DynamoDB"]
summary: "The AI services of a Vietnamese tarot, astrology and Tử Vi app: a chatbot with retrieval, the readings and the knowledge pipeline, each on AWS Lambda. Charts are calculated in code and the model only writes the explanation. Built during my AWS First Cloud Journey internship."
---

#### The problem

SorcererXStreme is a Vietnamese app for tarot, astrology, numerology and Tử Vi. This repository is its AI layer; the backend and frontend are separate projects by teammates.

#### Three services

- **Knowledge.** Reads reference records from S3, stores them in DynamoDB and indexes their meaning in Pinecone.
- **Readings.** Does the calculations in code, such as the Tử Vi chart or the numerology number, then asks a Bedrock model to explain them.
- **Chatbot.** Answers with the user's profile, the conversation so far and retrieved knowledge.

Each service is its own AWS Lambda function with its own GitHub Actions deployment. Built during the AWS First Cloud Journey internship.
