
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import './App.css';

import './index.css';
import Scroll1 from './components/Scroller1';
import Scroll2 from './components/Scroller2';
import Scroll3 from './components/Scroller3';

function App() {
  // Always register plugins at the top level
  gsap.registerPlugin(ScrollTrigger);

  useEffect(() => {
    // 1. Initialize Lenis for smooth scrolling
    const lenis = new Lenis();

    // 2. Synchronize ScrollTrigger with Lenis's scroll event
    lenis.on('scroll', ScrollTrigger.update);

    // 3. Tell GSAP's ticker to update Lenis on every frame
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000); // lenis.raf needs time in milliseconds
    });

    // Optional: Set GSAP's ticker to a lower priority
    gsap.ticker.lagSmoothing(0);

    // 4. Return a cleanup function to run when the component unmounts
    return () => {
      lenis.destroy(); // Destroy the Lenis instance
      // The GSAP ticker listener is automatically removed on component unmount
      // when using useGSAP hook, but if not, you'd need to remove it manually.
      // Since this is a global ticker, it's good practice to be mindful,
      // though GSAP handles its context well.
    };
  }, []); // Empty dependency array ensures this runs only once

  return (
    <div className="">
      <Scroll1 />
      <Scroll2 />
    <Scroll3/>
    </div>
  );
}

export default App;