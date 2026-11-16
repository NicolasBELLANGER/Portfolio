import NavBar from "./components/NavBar/NavBar";
import Hero from "./components/Hero/Hero";
import Projects from "./components/Project/Project";
import AboutMe from "./components/AboutMe/AboutMe";
import Skills from "./components/Skills/Skills";
import Footer from "./components/Footer/Footer";
import Contact from "./components/Contact/Contact";
import { useRevealOnScroll } from "./hooks/useReveal";

export default function App() {
  useRevealOnScroll();

  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <Projects />
        <AboutMe />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
