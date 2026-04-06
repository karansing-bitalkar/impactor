import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// Apply dark mode before React renders to prevent FOUC (Flash of Unstyled Content)
const stored = localStorage.getItem('impactor_dark_mode');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
if (stored === 'true' || (stored === null && prefersDark)) {
  document.documentElement.classList.add('dark');
}

createRoot(document.getElementById("root")!).render(<App />);
