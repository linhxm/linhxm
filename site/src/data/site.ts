import { getCollection } from 'astro:content';
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const email = 'nguyenvanlinh.1710.it@gmail.com';
export const linkedin = 'https://www.linkedin.com/in/nguyenvanlinh170704';
export const github = 'https://github.com/linhxm';
export const getProjects = async () => (await getCollection('projects')).sort((a, b) => b.data.date.localeCompare(a.data.date));
// Draft notes show only in `npm run dev`.
export const getNotes = async () =>
  (await getCollection('notes', (n) => import.meta.env.DEV || !n.data.draft)).sort((a, b) => +b.data.date - +a.data.date);
export const focus = ['Machine Learning', 'Deep Learning', 'Computer Vision', 'AI Agents', 'AI-Native', 'Cloud AI'];
export const skills = [
  ['Machine and deep learning', 'PyTorch, TensorFlow, scikit-learn, XGBoost, Hugging Face'],
  ['Computer vision and speech', 'OpenCV, YOLO, MediaPipe, OCR, SigLIP, Whisper'],
  ['AI agents and AI-native', 'LLM agents, RAG, Text-to-SQL, Qwen3, vLLM, Pinecone, FAISS'],
  ['Cloud AI and MLOps', 'Amazon Bedrock, SageMaker, Lambda, Step Functions, Docker, GitHub Actions'],
  ['Programming', 'Python, C, SQL, TypeScript, JavaScript'],
  ['Web and data', 'React, FastAPI, Flask, Node.js, MySQL, MongoDB'],
];
