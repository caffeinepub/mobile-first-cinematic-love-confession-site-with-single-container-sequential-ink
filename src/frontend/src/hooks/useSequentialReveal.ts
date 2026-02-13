import { useState, useCallback, useRef } from 'react';

interface ScriptLine {
  text: string;
  delay?: number;
  speed?: 'normal' | 'slow';
  pauseAfter?: number;
}

interface Line {
  text: string;
  id: string;
}

export function useSequentialReveal() {
  const [lines, setLines] = useState<Line[]>([]);
  const [isComplete, setIsComplete] = useState(false);
  const timeoutRefs = useRef<NodeJS.Timeout[]>([]);
  const isRunningRef = useRef(false);
  const lineCounterRef = useRef(0);

  const clearTimeouts = useCallback(() => {
    timeoutRefs.current.forEach(clearTimeout);
    timeoutRefs.current = [];
  }, []);

  const startReveal = useCallback((script: ScriptLine[], onComplete?: () => void) => {
    if (isRunningRef.current) return;
    isRunningRef.current = true;
    setIsComplete(false);

    let cumulativeDelay = 0;

    script.forEach((line, index) => {
      const lineDelay = line.delay || 600;
      cumulativeDelay += lineDelay;

      const timeout = setTimeout(() => {
        setLines((prev) => [
          ...prev,
          { text: line.text, id: `line-${lineCounterRef.current++}-${Date.now()}` }
        ]);

        // If this is the last line
        if (index === script.length - 1) {
          const finalTimeout = setTimeout(() => {
            setIsComplete(true);
            isRunningRef.current = false;
            if (onComplete) onComplete();
          }, line.pauseAfter || 100);
          timeoutRefs.current.push(finalTimeout);
        }
      }, cumulativeDelay);

      timeoutRefs.current.push(timeout);
    });
  }, []);

  const reset = useCallback(() => {
    clearTimeouts();
    setLines([]);
    setIsComplete(false);
    isRunningRef.current = false;
  }, [clearTimeouts]);

  return {
    lines,
    isComplete,
    startReveal,
    reset
  };
}
