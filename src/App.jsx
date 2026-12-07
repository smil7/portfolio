import { MotionConfig } from "framer-motion";
import { Navbar } from "./components/layout/Navbar";
import { Hero } from "./components/sections/Hero";
import { Projects } from "./components/sections/Projects";
import { Career } from "./components/sections/Career";
import { Skills } from "./components/sections/Skills";
import { Trophies } from "./components/sections/Trophies";
import { About } from "./components/sections/About";
import { Contact } from "./components/sections/Contact";
import { Footer } from "./components/layout/Footer";

function App() {
  return (
    // reducedMotion="user": framer-motion skips movement when the OS asks for reduced motion.
    <MotionConfig reducedMotion="user">
      {/* overflow-x-clip: slide-in elements start off to the side and must not widen the page. */}
      <div className="grain min-h-screen overflow-x-clip">
        <a href="#main" className="skip-link">Skip to content</a>
        <Navbar />
        <main id="main">
          <Hero />
          <About />
          <Projects />
          <Career />
          <Skills />
          <Trophies />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
