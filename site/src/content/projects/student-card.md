---
kind: "publication"
date: "2025-06"
when: "Jun 2025"
title: "YOLOv10 Student Card Information Extraction"
award: "JAIT, Scopus Q3 journal"
url: "https://doi.org/10.12720/jait.16.6.777-785"
tools: ["YOLOv10","Tesseract","OpenCV"]
summary: "Replaces typing student cards in by hand: YOLOv10 finds the card in a photo, then OCR reads the name and student ID and crops the portrait. **94.6% accuracy**. Co-author, Journal of Advances in Information Technology (JAIT), vol. 16, no. 6."
---

#### The problem

Copying names and student numbers from cards by hand is slow and easy to get wrong. This paper describes a pipeline that reads the card from an ordinary photo.

#### How it works

1. YOLOv10 finds the card and the areas that matter on it.
2. OpenCV prepares each area for reading.
3. Tesseract reads the name and the student ID, and the portrait is cropped out.

#### Result

The pipeline reaches 94.6% accuracy. The paper was peer-reviewed and appeared in the Journal of Advances in Information Technology (Scopus Q3), vol. 16, no. 6, 2025.
