import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';

interface ChoiceButtonsProps {
  onYes: () => void;
  onNo: () => void;
  noPressed: boolean;
}

export default function ChoiceButtons({ onYes, onNo, noPressed }: ChoiceButtonsProps) {
  const [showRejection, setShowRejection] = useState(false);
  const [noShaking, setNoShaking] = useState(false);

  useEffect(() => {
    if (noPressed) {
      setNoShaking(true);
      setTimeout(() => {
        setShowRejection(true);
        setNoShaking(false);
      }, 500);
    }
  }, [noPressed]);

  return (
    <div className="choice-buttons-container">
      <div className="button-row">
        <Button
          onClick={onYes}
          className="choice-button yes-button"
          size="lg"
        >
          YES 💘
        </Button>
        
        <Button
          onClick={onNo}
          className={`choice-button no-button ${noShaking ? 'shake' : ''} ${noPressed ? 'fade-out' : ''}`}
          size="lg"
          disabled={noPressed}
        >
          NO 😒
        </Button>
      </div>
      
      {showRejection && (
        <p className="rejection-message">
          That answer does not exist.
        </p>
      )}
    </div>
  );
}
