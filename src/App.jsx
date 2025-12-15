import React, { useEffect, useRef, useCallback } from 'react'
import { ReactLenis } from 'lenis/react'
import Lenis from 'lenis'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

import Navbar from './components/Navbar'
import Banner from './components/Banner'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'


// Register GSAP ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger)

// Custom Hook for Lenis RAF
const useLenisRaf = (lenisRef) => {
  useEffect(() => {
    let rafId;

    const update = (time) => {
      const lenisInstance = lenisRef.current?.lenis;
      if (lenisInstance) {
        lenisInstance.raf(time);
        rafId = requestAnimationFrame(update);
      }
    };

    rafId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafId);
  }, [lenisRef]);
};

const App = () => {
  const lenisRef = useRef(null);

  useLenisRaf(lenisRef);

  return (
    <>
      <ReactLenis root options={{ autoRaf: true }} ref={lenisRef} />
      <div className="main min-h-screen w-full bg-stone-950">
        <Navbar />
        <Banner />
        <About />
        <Skills />
        <Projects />
        
      </div>
    </>
  );
};

export default App;
