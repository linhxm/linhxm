---
kind: "project"
date: "2026-01"
when: "2026"
title: "Sign Language Translation with Reinforcement Learning"
url: "https://github.com/linhxm/Sign-Language-REL"
tools: ["PyTorch","MediaPipe","Transformer"]
summary: "Turns sign language video into written German from body and hand keypoints. Compares six pose encoders and eight reinforcement learning methods in one pipeline; the best adds **0.76 BLEU-4** over standard training."
---

#### The problem

Can reinforcement learning improve a sign language translator after normal training is finished? This project tests that on PHOENIX-2014T, a set of German weather broadcasts with sign language.

#### How it works

1. MediaPipe turns each frame into 183 numbers describing the body and hands.
2. A pose encoder reads the movement over time. Six designs are compared, including Transformer, graph and temporal convolution networks.
3. A Transformer decoder writes the sentence.
4. After standard training, a second stage rewards translations closer to the reference and penalises repeated or very short sentences.

#### Result

The best reinforcement learning setup adds 0.76 BLEU-4 over the same model with standard training. The gain depends on the method and on the amount of data. A demo shows the translations before and after, side by side.
