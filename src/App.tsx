import About from "./components/About";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import { useTheme } from "./hooks/useTheme";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Blog from "./components/Blog";
import Hobbies from "./components/Hobbies";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <>
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />
      <main className="container" style={{ display: 'flex', flexDirection: 'column', gap: '3lh' }}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Blog />
        <Hobbies />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
