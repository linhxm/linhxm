---
kind: "research"
date: "2026-12"
when: "2026"
title: "Deepfake Video and Voice Detection for Vietnamese"
url: "https://github.com/linhxm/vn-av-df-forensics"
tools: ["PyTorch","AV-HuBERT","XLS-R"]
summary: "**M3-R**, a new architecture that finds fake videos and voices, and a **new Vietnamese dataset** built to train and test it. It is tested on generators and voices it never saw in training, and beats the best baseline at every video quality tested. I am now preparing it for a conference."
---

#### The problem

Most deepfake detectors are trained on English data and drop when they meet a new language, a new generator or a compressed file. This project builds the Vietnamese data first, then a detector that has to cope with all three.

#### The dataset

Every real clip is turned into six combinations: real or lip-synced video, with the original voice, real audio spliced in, or an AI voice. Each part has 40 speakers, split so that nobody appears in both training and test. Two lip-sync generators (LatentSync, Diff2Lip) and three voice methods (VoxCPM2, viXTTS, F5 inpainting) are used only at test time.

#### The M3-R architecture

M3-R looks at the lips, listens to the voice, and checks whether the two move together. Training uses pairs of the same clip, clean and re-compressed at 480p and 360p, so that compression alone does not look like a fake. Below 360p the visual evidence is skipped and the voice decides.

#### Results

Tested once on 7,368 clips from 31 unseen speakers. The pass criteria were written down before the test.

| AUC | 720p | 480p | 360p |
|---|---|---|---|
| **M3-R** | **0.973** | **0.962** | **0.914** |
| Best baseline | 0.935 | 0.913 | 0.848 |
| Second training seed | 0.971 | 0.960 | 0.907 |

The hardest cases are voices from unseen tools, at 0.905 to 0.911 AUC.
