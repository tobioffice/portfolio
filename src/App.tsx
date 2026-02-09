import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import ContactMe from "./components/ContactMe";
import { Links } from "./constants/links";
import { useMenuToggle } from "./hooks/useMenuToggle";

function App() {
  const { isOpen, toggleMenu } = useMenuToggle();

  return (
    <>
      <NavBar links={Links} toggleMenu={toggleMenu} isOpen={isOpen} />
      <Hero isOpen={isOpen} />
      <Stats />
      <Skills />
      <Projects />
      <ContactMe />
    </>
  );
}

export default App;
