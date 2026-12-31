---
kind: "research"
date: "2026-01"
when: "2026"
title: "Sign Language Translation with Reinforcement Learning"
url: "https://github.com/linhxm/Sign-Language-REL"
tools: ["PyTorch","MediaPipe","Transformer"]
summary: "Turns sign language video into written German. Reinforcement learning is built into the **loss function**, so the model learns from the quality of the whole sentence. Among six pose encoders and eight training methods, the best adds **0.76 BLEU-4** over standard training."
---

#### The question

Standard training teaches a translator to guess the next word. Its translations, however, are judged as whole sentences, with a score called BLEU. This study puts that score into the loss through reinforcement learning and asks whether the translations improve.

#### The loss

1. The model is first trained the standard way, with cross-entropy.
2. It then writes two translations of the same video: one sampled at random and one that is its best guess.
3. Both are scored against the reference. The difference between the two scores weights the loss, so wording that beats the model's own best guess becomes more likely.
4. The reward also takes points away for repeated or very short sentences.

This method is called self-critical training. It is compared with others such as PPO, minimum risk training and DPO.

#### The model

MediaPipe turns each video frame into 183 numbers describing the body and hands. A pose encoder reads the movement over time, and a Transformer decoder writes the sentence. Six encoders are compared, including Transformer, graph and temporal convolution networks. The data is PHOENIX-2014T, a set of German weather broadcasts with sign language.

#### Result

The best setup adds 0.76 BLEU-4 over the same model with standard training. The gain depends on the method and on the amount of data. A demo shows the translations before and after, side by side.
