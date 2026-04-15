import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import WhyMe from './components/WhyMe';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MadeInOmniCom from './components/MadeInOmniCom';

export default function App() {
  return (
    <div className="min-h-screen" style={{ background: '#05050f' }}>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Services />
        <Portfolio />
        <WhyMe />
        <Contact />
      </main>
      <Footer />
      <MadeInOmniCom />
    </div>
  );
}
