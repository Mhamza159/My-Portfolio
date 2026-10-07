import { useLenis } from "./hooks/useLenis";
import { CustomCursor } from "./components/CustomCursor";
import { NoiseOverlay } from "./components/NoiseOverlay";
import { Preloader } from "./sections/Preloader";
import { Navbar } from "./sections/Navbar";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Skills } from "./sections/Skills";
import { Projects } from "./sections/Projects";
import { Journey } from "./sections/Journey";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";

const App = () => {
  // Initialize Lenis smooth scroll synchronized with GSAP
  useLenis();

  return (
    <div className="relative min-h-screen bg-[#05060f] text-[#e6e8f0] selection:bg-[#7c3aed]/30 selection:text-[#06b6d4]">
      {/* 0-100% Preloader */}
      <Preloader />

      {/* Film grain noise overlay */}
      <NoiseOverlay />

      {/* Trailing ring custom cursor */}
      <CustomCursor />

      {/* Background ambient lighting gradients */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-[#7c3aed]/15 rounded-full blur-[160px]" />
        <div className="absolute top-[40%] -right-40 w-[600px] h-[600px] bg-[#06b6d4]/10 rounded-full blur-[160px]" />
        <div className="absolute bottom-0 left-[20%] w-[500px] h-[500px] bg-[#7c3aed]/10 rounded-full blur-[160px]" />
      </div>

      {/* Main Experience Layout */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Journey />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
