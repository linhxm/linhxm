import { getCollection } from 'astro:content';
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const email = 'nguyenvanlinh.1710.it@gmail.com';
export const linkedin = 'https://www.linkedin.com/in/nguyenvanlinh170704';
export const github = 'https://github.com/linhxm';
export const getProjects = async () => (await getCollection('projects')).sort((a, b) => b.data.date.localeCompare(a.data.date));
// Draft notes show only in `npm run dev`.
export const getNotes = async () =>
  (await getCollection('notes', (n) => import.meta.env.DEV || !n.data.draft)).sort((a, b) => +b.data.date - +a.data.date);
