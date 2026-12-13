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
    description: 'Citation-backed RAG assistant for university policies and syllabi powered by hybrid FAISS + BM25 search, cross-encoder re-ranking, refusal guardrails, and LoRA fine-tuned Flan-T5.',
    technologies: ['Python', 'FastAPI', 'FAISS', 'PyTorch', 'Hugging Face'],
    image: '/kryon.png',
    featured: true,
    github: 'https://github.com/biswa16-dev/Kryon',
    live: 'https://kryon-rag.web.app/'
  },
  {
    id: '2',
    title: 'Veridex',
    description: 'Multimodal intelligence & verification platform turning unstructured text, voice, images, and URLs into Search-grounded claim checks, risk alerts, and structured action plans via Google Gemini and FastAPI.',
    technologies: ['Google Gemini', 'Python', 'FastAPI', 'React', 'TypeScript'],
    image: '/veridex.jpg',
    github: 'https://github.com/biswa16-dev/Veridex',
    live: 'https://veridexgemini.web.app/'
  },
  {
    id: '3',
    title: 'StockSense',
    description: 'An immersive Inventory Management System with a beautiful glassmorphism UI, real-time analytics, and seamless stock operations.',
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'Socket.io', 'Firebase'],
    image: '/stocksense.png',
    github: 'https://github.com/biswa16-dev/StockSense',
    live: 'https://stocksenseims.web.app/'
  },
  {
    id: '4',
    title: 'Arrivo',
    description: 'Real-time intra-campus shuttle radar and transit platform featuring live GPS tracking, stop crowd signals, bunching detection, and transparent gate fares.',
    technologies: ['Next.js', 'React', 'TypeScript', 'MongoDB', 'Tailwind CSS'],
    image: '/arrivo.jpg',
    github: 'https://github.com/biswa16-dev/Arrivo',
    live: 'https://arrivo-amber.vercel.app/'
  },
  {
    id: '5',
    title: 'EmoSync',
    description: 'A high-fidelity IoT biometric telemetry platform and medical data visualization dashboard with real-time analytics.',
    technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Tailwind CSS', 'ESP32'],
    image: '/cover.png',
    github: 'https://github.com/biswa16-dev/EmoSync',
    live: 'https://emo-sync-mu.vercel.app'
  },
  {
    id: '6',
    title: 'Truvix',
    description: 'Decentralized News Verification Portal.',
    technologies: ['JavaScript', 'Node.js', 'HTML', 'Vanilla CSS'],
    image: '/truvix_cover.png',
    github: 'https://github.com/biswa16-dev/Truvix',
    live: 'https://truvix-pi.vercel.app/'
  }
];
