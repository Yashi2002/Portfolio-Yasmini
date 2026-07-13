import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { Atmosphere } from "./components/chrome/Atmosphere";
import { Cursor } from "./components/chrome/Cursor";
import { Preloader } from "./components/chrome/Preloader";
import { Nav } from "./components/chrome/Nav";
import { Intro } from "./components/sections/Intro";
import { Work } from "./components/sections/Work";
import { Research } from "./components/sections/Research";
import { Leadership } from "./components/sections/Leadership";
import { Experience } from "./components/sections/Experience";
import { Stack } from "./components/sections/Stack";
import { Writing } from "./components/sections/Writing";
import { Contact } from "./components/sections/Contact";
import { useSmoothScroll } from "./hooks/useSmoothScroll";

export default function App() {
  useSmoothScroll();
  const [loaded, setLoaded] = useState(false);

  return (
    /**
     * reducedMotion="user" makes Framer drop transform and layout animations for
     * anyone who asks the OS for less motion. The CSS media query in index.css
     * can't do this on its own: Framer animates by writing inline styles from
     * JS, not through CSS transitions, so the query never sees those animations.
     * Opacity fades are kept — they carry no motion.
     */
    <MotionConfig reducedMotion="user">
      <Preloader onDone={() => setLoaded(true)} />
      <Atmosphere />
      <Cursor />
      <Nav />

      {/* Held inert until the preloader clears, so the opening reveals aren't
          spent behind the panel. */}
      <main
        className="relative z-10"
        aria-hidden={!loaded}
        style={{ visibility: loaded ? "visible" : "hidden" }}
      >
        <Intro />
        <Work />
        <Research />
        <Leadership />
        <Experience />
        <Stack />
        <Writing />
        <Contact />
      </main>
    </MotionConfig>
  );
}
