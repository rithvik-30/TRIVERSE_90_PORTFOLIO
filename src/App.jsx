import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import GithubSection from './components/GithubSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      {/* Sticky Header Nav */}
      <Navbar />

      {/* Main Sections */}
      <main>
        {/* Profile Hero section with FaultyTerminal */}
        <Hero />

        {/* Biography */}
        <About />

        {/* Skills categorization */}
        <Skills />

        {/* Interactive projects filtering */}
        <Projects />

        {/* Education Timeline */}
        <Education />

        {/* Certifications and Credentials */}
        <Certifications />

        {/* GitHub Live statistics */}
        <GithubSection />

        {/* Validation-backed contact form */}
        <Contact />
      </main>

      {/* Footer information */}
      <Footer />
    </>
  );
}
