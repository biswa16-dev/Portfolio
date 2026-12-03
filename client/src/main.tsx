import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
export const projects = [
  {
    id: '1',
    title: 'Kryon',
    description: 'An academic regulations RAG assistant providing verified answers for attendance, exams, and course syllabi, grounded strictly in official university documents.',
    technologies: ['Python', 'FastAPI', 'PyTorch', 'FAISS', 'Hugging Face', 'NumPy'],
    image: '/kryon_cover.jpg',
    featured: true,
    github: 'https://github.com/biswa16-dev/Kryon',
    live: 'https://kryon-rag.web.app/'
  },
  {
    id: '2',
    title: 'StockSense',
    description: 'An immersive Inventory Management System with a beautiful glassmorphism UI, real-time analytics, and seamless stock operations.',
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'Socket.io', 'Firebase'],
    image: '/stocksense.png',
    github: 'https://github.com/biswa16-dev/StockSense',
    live: 'https://stocksenseims.web.app/'
  },
  {
    id: '3',
    title: 'EmoSync',
    description: 'A high-fidelity IoT biometric telemetry platform and medical data visualization dashboard with real-time analytics.',
    technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Tailwind CSS', 'ESP32'],
    image: '/cover.png',
    github: 'https://github.com/biswa16-dev/EmoSync',
    live: 'https://emo-sync-mu.vercel.app'
  }
];
