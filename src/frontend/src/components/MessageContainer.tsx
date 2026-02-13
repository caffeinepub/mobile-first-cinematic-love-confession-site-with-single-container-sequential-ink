import { useEffect, useRef } from 'react';
import InkRevealLine from './InkRevealLine';

interface Line {
  text: string;
  id: string;
}

interface MessageContainerProps {
  lines: Line[];
}

export default function MessageContainer({ lines }: MessageContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lastLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (lastLineRef.current && containerRef.current) {
      lastLineRef.current.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'nearest'
      });
    }
  }, [lines.length]);

  return (
    <div ref={containerRef} className="message-container">
      <div className="message-content">
        {lines.map((line, index) => (
          <div 
            key={line.id}
            ref={index === lines.length - 1 ? lastLineRef : null}
          >
            <InkRevealLine text={line.text} />
          </div>
        ))}
      </div>
    </div>
  );
}
