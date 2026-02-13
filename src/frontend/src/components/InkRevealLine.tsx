import { useEffect, useState } from 'react';

interface InkRevealLineProps {
  text: string;
}

export default function InkRevealLine({ text }: InkRevealLineProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [showGlow, setShowGlow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 50);
    const glowTimer = setTimeout(() => {
      setShowGlow(true);
      setTimeout(() => setShowGlow(false), 1000);
    }, 800);

    return () => {
      clearTimeout(timer);
      clearTimeout(glowTimer);
    };
  }, []);

  return (
    <p className={`ink-reveal-line ${isVisible ? 'visible' : ''} ${showGlow ? 'glow' : ''}`}>
      {text}
    </p>
  );
}
