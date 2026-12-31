---
kind: "project"
date: "2026-03"
when: "Mar 2026"
title: "MuVi Search: AI Video Search Engine"
award: "Top 1 in class, 9.5/10"
url: "https://github.com/nhatm2400/muvi-search"
tools: ["SigLIP","YOLOv8","Whisper","PaddleOCR","FAISS"]
summary: "Finds a moment in Vietnamese videos by what is shown, what is written on screen and what is said, then merges the three searches into one ranking. **I led the team and built the input and the output**: understanding the question, and ranking the results."
---

#### The problem

People remember a video by a scene, a caption or a sentence, and rarely by its title. MuVi Search accepts any of these in one Vietnamese query.

#### My part

I built the two ends of the system. At the input, one question is split into what to look for in the images, in the on-screen text and in the sound. At the output, the results of the three searches are merged into one ranking. My teammates built the three searches in between.

#### How it works

1. **Index.** Videos are cut into scenes and key frames. YOLOv8 crops the objects in each frame so that small details can be found too. SigLIP describes the images, PaddleOCR reads on-screen text and Whisper transcribes speech.
2. **Split the query.** A language model separates it into what is seen, written, said or heard. A simple rule-based split takes over if the model fails.
3. **Merge.** Each search returns its own list. Reciprocal rank fusion combines them, so a moment found by several searches rises to the top.

The project ranked first in the class with 9.5/10.
