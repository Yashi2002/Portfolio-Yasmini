import { MotionConfig } from "framer-motion";
import { Atmosphere } from "./components/chrome/Atmosphere";
import { Cursor } from "./components/chrome/Cursor";
import { Nav } from "./components/chrome/Nav";
import { SakuraPetals } from "./components/sakura/SakuraPetals";
import { SakuraScrollCanopy } from "./components/sakura/SakuraTree";
import { Intro } from "./components/sections/Intro";
import { Work } from "./components/sections/Work";
import { Research } from "./components/sections/Research";
import { Leadership } from "./components/sections/Leadership";
import { Experience } from "./components/sections/Experience";
import { Stack } from "./components/sections/Stack";
import { Writing } from "./components/sections/Writing";
import { Contact } from "./components/sections/Contact";
import { MascotCompanion } from "./components/ui/PixelMascot";
import { useSmoothScroll } from "./hooks/useSmoothScroll";

export default function App() {
  useSmoothScroll();

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-cherry focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-cream"
      >
        Skip to main content
      </a>
      <Atmosphere />
      <SakuraPetals />
      <SakuraScrollCanopy />
      <Cursor />
      <Nav />
      <main id="main-content" className="relative z-10">
        <Intro />
        <Work />
        <Research />
        <Leadership />
        <Experience />
        <Stack />
        <Writing />
        <Contact />
      </main>
      <MascotCompanion />
    </MotionConfig>
  );
}
