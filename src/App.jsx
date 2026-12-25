import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import QuoteScroll from './components/QuoteScroll';
import About from './components/About';
import Education from './components/Education';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import BeyondCode from './components/BeyondCode';
import CV from './components/CV';
import Footer from './components/Footer';

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <>
      <Navbar theme={theme} onToggleTheme={handleToggleTheme} />
      <Hero />
      <QuoteScroll />
      <About />
      <Education />
      <Projects />
      <Certifications />
      <BeyondCode />
      <CV />
      <Footer />
    </>
  );
}

export default App;