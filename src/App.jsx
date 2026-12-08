import { useLenis } from "./hooks/useLenis";
import { useTheme } from "./hooks/useTheme";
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
  useLenis();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-paper text-ink theme-surface">
      <Preloader />
      <NoiseOverlay />

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default App;
