import { useEffect, useRef, useState } from 'react';
import { scrollQuotes } from '../data/portfolioData';
import './QuoteScroll.css';

function QuoteScroll() {
  const containerRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [quote, setQuote] = useState('');

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const randomIndex = Math.floor(Math.random() * scrollQuotes.length);
          setQuote(scrollQuotes[randomIndex]);
          setIsOpen(true);
        } else {
          setIsOpen(false);
        }
      },
      {
        threshold: 0.35,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`quote-scroll ${isOpen ? 'quote-scroll--open' : ''}`}
      aria-live="polite"
    >
      <div className="quote-scroll__rule" />
      <div className="quote-scroll__inner">
        <blockquote className="quote-scroll__text">“{quote}”</blockquote>
      </div>
      <div className="quote-scroll__rule" />
    </div>
  );
}

export default QuoteScroll;