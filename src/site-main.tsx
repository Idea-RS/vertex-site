import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './site.css';
import { Analytics } from './Analytics';
import Noise from '@/components/reactbits/Noise';
import { Hero, Nav, Problem, Systems } from '@/sections/Top';
import { Features, Layers, Reads } from '@/sections/Middle';
import { Brain, FAQ, Footer, Hand, Security } from '@/sections/Bottom';

function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Systems />
        <Problem />
        <Reads />
        <Layers />
        <Features />
        <Security />
        <Brain />
        <FAQ />
        <Hand />
      </main>
      <Footer />
      <Noise fixed opacity={0.05} blendMode="multiply" fps={12} contrast={0.55} zIndex={60} />
    </>
  );
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /><Analytics /></StrictMode>);
