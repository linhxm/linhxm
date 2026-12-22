<h2 align="center">Hi there, I'm Nguyễn Văn Linh</h2>
<p align="center"><em>From Rice Fields to Neural Networks</em></p>

<img align="right" width="150" src="https://user-images.githubusercontent.com/74038190/216655813-c9147cb2-cfee-4955-b591-52cac08f1f60.gif">

```yaml
linh@github ────────────────────────────────
. Role: ........................ AI Engineer (student)
. Background: .................. Digital Farmer
. Education: ................... B.Sc. Artificial Intelligence, FPT University
. Focus: ....................... Deep learning, computer vision, LLM agents

- Highlights ───────────────────────────────
. Research: .................... Deepfake video & voice detection
. Publication: ................. Scopus Q3 journal paper (2025)
. Award: ....................... Judges' Choice, AWS Agentic AI Build Week
. Experience: .................. AWS First Cloud Journey intern (2025)

- Contact ──────────────────────────────────
. Email: ....................... nguyenvanlinh.1710.it@gmail.com
. LinkedIn: .................... nguyenvanlinh170704
. Discord: ..................... linhxm2697

- Language ─────────────────────────────────
. Languages.Programming: ....... Python, C, SQL, JavaScript, TypeScript
. Languages.Human: ............. Vietnamese, English, Japanese

- Stack ────────────────────────────────────
. Stack.DeepLearning: .......... PyTorch, TensorFlow, Hugging Face, scikit-learn
. Stack.Vision/Audio: .......... OpenCV, YOLO, MediaPipe, OCR, SigLIP, Whisper
. Stack.LLM: ................... Amazon Bedrock, Qwen3, vLLM, RAG, Pinecone, FAISS
. Stack.Cloud/MLOps: ........... AWS (Lambda, SageMaker, Step Functions), Docker
. Stack.Web: ................... React, FastAPI, Flask, Node.js, MySQL, MongoDB
```

## Projects by field

| Field | Projects |
|---|---|
| **Computer Vision** | [Deepfake Detection](https://github.com/linhxm/vn-av-df-forensics) · [Student Card Extraction (paper)](https://doi.org/10.12720/jait.16.6.777-785) · [MuVi Search](https://github.com/nhatm2400/muvi-search) · [Sign Language Translation](https://github.com/linhxm/Sign-Language-REL) |
| **Autonomous Driving** | [BeliefMem](https://github.com/linhxm/BeliefMem_AD) |
| **Speech and Audio** | [Deepfake Detection](https://github.com/linhxm/vn-av-df-forensics) · [MuVi Search](https://github.com/nhatm2400/muvi-search) |
| **LLM and AI Agents** | [AABW](https://github.com/AABW-SixPillars/AABW_Full_Architecture) · [SOCAI](https://github.com/linhxm/socai) · [SorcererXStreme AI](https://github.com/linhxm/SorcererXStreme-AI) |
| **RAG and Search** | [AABW](https://github.com/AABW-SixPillars/AABW_Full_Architecture) · [SorcererXStreme AI](https://github.com/linhxm/SorcererXStreme-AI) · [MuVi Search](https://github.com/nhatm2400/muvi-search) |
| **Reinforcement Learning** | [Sign Language Translation](https://github.com/linhxm/Sign-Language-REL) |
| **Machine Learning** | [BeliefMem](https://github.com/linhxm/BeliefMem_AD) · [AABW](https://github.com/AABW-SixPillars/AABW_Full_Architecture) |
| **Cloud (AWS) and MLOps** | [AABW](https://github.com/AABW-SixPillars/AABW_Full_Architecture) · [SorcererXStreme AI](https://github.com/linhxm/SorcererXStreme-AI) · [SOCAI](https://github.com/linhxm/socai) |

## Projects

**1. [Deepfake Video and Voice Detection for Vietnamese](https://github.com/linhxm/vn-av-df-forensics)**<br>
`Deep Learning` `Computer Vision` `Speech` · `PyTorch` `AV-HuBERT` `XLS-R` · Independent research · 2026

A Vietnamese dataset of fake lip-sync videos and AI-cloned voices from 13 generation tools, and a deep learning model that checks the lips, the voice and their sync.
**0.973 AUC**, +0.039 over the best baseline; still **0.914 AUC** on low-quality 360p video.

**2. [BeliefMem: Memory for Occluded Objects in Autonomous Driving](https://github.com/linhxm/BeliefMem_AD)**<br>
`Deep Learning` `Object Tracking` `Bayesian Filtering` · `PyTorch` `Numba` `nuScenes` `CenterPoint` · Independent research · Dec 2026

A learned belief filter that helps a self-driving car remember vehicles and pedestrians it can no longer see. It estimates where each hidden object is, how uncertain that is, and whether it is still there.
On nuScenes objects hidden for 1 s or more: **1.33 m position error vs 1.62 m** for GRU, Transformer and Mamba (**18% lower**), with about 5–6× fewer parameters.

**3. [AABW: AI Agents for Anti-Money-Laundering](https://github.com/AABW-SixPillars/AABW_Full_Architecture)**<br>
`AI Agents` `LLM` `RAG` `Machine Learning` `AWS` · `Amazon Bedrock` `XGBoost` `SageMaker` `Step Functions` · **Judges' Choice**, Agentic AI Build Week (AWS) · Jul 2026

An AWS system that reviews bank transactions. A machine learning model scores every transaction, AI agents investigate only the suspicious ones using FATF rules and Vietnamese AML law (RAG), and a human analyst approves every case.

**4. [YOLOv10 Student Card Information Extraction](https://doi.org/10.12720/jait.16.6.777-785) (paper)**<br>
`Computer Vision` `OCR` · `YOLOv10` `Tesseract` `OpenCV` · **Scopus Q3** journal (JAIT, vol. 16, no. 6) · Jun 2025 · co-author

A computer vision system that replaces manual data entry of student cards at **94.6% accuracy**: YOLOv10 finds the card, OCR reads the name, student ID and photo.

**5. [SOCAI: AI Assistant for Small-Shop Sales Data](https://github.com/linhxm/socai)**<br>
`LLM Agent` `Text-to-SQL` · `Qwen3` `vLLM` `DuckDB` `Docker` · AI competition · Nov 2026

An offline LLM agent that answers Vietnamese questions about messy sales spreadsheets. It writes queries for code to run instead of guessing numbers, and skips questions it is unsure about.
Score on unseen shops: **0.22 → 0.72**.

**6. [SorcererXStreme AI](https://github.com/linhxm/SorcererXStreme-AI)**<br>
`LLM` `RAG` `AWS` · `Amazon Bedrock` `Pinecone` `AWS Lambda` `DynamoDB` `GitHub Actions` · AWS First Cloud Journey internship · 2025

The AI layer of a Vietnamese tarot and astrology app: an LLM chatbot with RAG, plus tarot, astrology, numerology and Tử Vi readings, running as 3 serverless AWS Lambda services with CI/CD.

**7. [MuVi Search: AI Video Search Engine](https://github.com/nhatm2400/muvi-search)**<br>
`Computer Vision` `OCR` `Speech` `Retrieval` · `SigLIP` `YOLOv8` `Whisper` `PaddleOCR` `FAISS` · Team lead · **Top 1 in class** (9.5/10) · Mar 2026

Search Vietnamese videos by what is **seen** (SigLIP), **written** on screen (OCR) and **said** (Whisper), then merge the three result lists into one ranking.

**8. [Sign Language Translation with Reinforcement Learning](https://github.com/linhxm/Sign-Language-REL)**<br>
`Computer Vision` `NLP` `Reinforcement Learning` · `PyTorch` `MediaPipe` `Transformer` · Personal project · 2026

Turns German sign-language video into sentences from body and hand keypoints. Compares 6 model architectures and 8 reinforcement learning methods; RL improves translation by up to **+0.76 BLEU-4**.
