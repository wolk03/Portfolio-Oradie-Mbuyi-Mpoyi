import Header from '../components/Header';
import Intro from '../components/Intro';
import Projects from '../components/Projects';
import Gallery from '../components/Gallery';
import Experience from '../components/Experience';
import Skills from '../components/Skills';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import { useReveal } from '../hooks/useReveal';

export default function Home() {
  useReveal();

  return (
    <>
      <Header overlay />
      <main>
        <Intro />
        <Projects />
        <Gallery />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
