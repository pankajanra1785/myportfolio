import { Skills } from './components/Skills';
import { Gallery } from './components/Gallery';
import { useRef } from 'react';
import { Scene } from './components/Scene';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Work } from './components/Work';
import { Profile } from './components/Profile';
import { Footer } from './components/Footer';
import { useSceneMotion } from './hooks/useSceneMotion';
import { content } from './data/content';

export default function App() {
  const root = useRef<HTMLDivElement>(null);
  useSceneMotion(root);
  return <div className="portfolio" ref={root}><Scene /><div className="scroll-progress" aria-hidden="true"><span className="progress-fill" /></div><Header /><main><Hero /><Gallery /><Work /><Skills /><Profile /></main><Footer /><div className="scene-clock ink"><span className="clock-icons" aria-hidden="true"><span className="clock-sun">☀</span><span className="clock-moon">☾</span></span><span className="scene-clock-copy"><span>{content.labels.sceneTime}</span><span className="scene-time-value">6:00 AM</span></span></div><div className="custom-cursor" aria-hidden="true"><span className="cursor-dot" /><span className="cursor-ring"><span className="ring-inner"><span className="cursor-label">{content.labels.view}</span></span></span></div></div>;
}
