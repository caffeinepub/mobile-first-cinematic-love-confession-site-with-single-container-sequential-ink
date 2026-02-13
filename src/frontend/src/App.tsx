import { useEffect, useState } from 'react';
import MessageContainer from './components/MessageContainer';
import ParticleLayer from './components/ParticleLayer';
import PaperTextureOverlay from './components/PaperTextureOverlay';
import ChoiceButtons from './components/ChoiceButtons';
import OverloadOverlay from './components/OverloadOverlay';
import KissButton from './components/KissButton';
import KissEffectsLayer from './components/KissEffectsLayer';
import ScreenEffectsLayer from './components/ScreenEffectsLayer';
import { useSequentialReveal } from './hooks/useSequentialReveal';
import { openingScript, confessionScript, finalScript } from './content/script';

type AppState = 'opening' | 'choice' | 'overload' | 'confession' | 'final' | 'kiss' | 'complete';

function App() {
  const [appState, setAppState] = useState<AppState>('opening');
  const [showButtons, setShowButtons] = useState(false);
  const [noPressed, setNoPressed] = useState(false);
  const [particleIntensity, setParticleIntensity] = useState<'normal' | 'overload'>('normal');
  const [showOverload, setShowOverload] = useState(false);
  const [showScreenEffects, setShowScreenEffects] = useState(false);
  const [showKissButton, setShowKissButton] = useState(false);
  const [showKissEffects, setShowKissEffects] = useState(false);
  const [interactionLocked, setInteractionLocked] = useState(false);

  const { lines, isComplete, startReveal } = useSequentialReveal();

  // Start opening sequence on mount
  useEffect(() => {
    startReveal(openingScript, () => {
      setShowButtons(true);
    });
  }, []);

  const handleNo = () => {
    if (interactionLocked || noPressed) return;
    setNoPressed(true);
  };

  const handleYes = () => {
    if (interactionLocked) return;
    setInteractionLocked(true);
    setShowButtons(false);
    setAppState('overload');
    
    // Start overload sequence
    setShowOverload(true);
    setShowScreenEffects(true);
    setParticleIntensity('overload');

    // After 4 seconds, calm down and start confession
    setTimeout(() => {
      setShowOverload(false);
      setShowScreenEffects(false);
      setParticleIntensity('normal');
      setAppState('confession');
      
      startReveal(confessionScript, () => {
        setAppState('final');
        startReveal(finalScript, () => {
          setShowKissButton(true);
        });
      });
    }, 4000);
  };

  const handleKiss = () => {
    if (interactionLocked && appState !== 'final') return;
    setShowKissButton(false);
    setShowKissEffects(true);
    setAppState('kiss');

    // After kiss effects, show final message
    setTimeout(() => {
      setShowKissEffects(false);
      setAppState('complete');
      startReveal([
        { text: "I choose you. Always.", delay: 800 },
        { text: "Forever fingers crossed.", delay: 800 },
        { text: "My love. My home.", delay: 800 }
      ]);
    }, 3000);
  };

  return (
    <div className="app-container">
      <PaperTextureOverlay />
      <ParticleLayer intensity={particleIntensity} />
      {showScreenEffects && <ScreenEffectsLayer />}
      {showOverload && <OverloadOverlay />}
      {showKissEffects && <KissEffectsLayer />}
      
      <main className="main-content">
        <MessageContainer lines={lines} />
        
        {showButtons && appState === 'opening' && (
          <ChoiceButtons 
            onYes={handleYes}
            onNo={handleNo}
            noPressed={noPressed}
          />
        )}

        {showKissButton && (
          <KissButton onClick={handleKiss} />
        )}
      </main>

      <footer className="app-footer">
        <p>
          Built with <span className="love-icon">♥</span> using{' '}
          <a 
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname || 'love-confession')}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            caffeine.ai
          </a>
        </p>
        <p className="footer-year">© {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}

export default App;
