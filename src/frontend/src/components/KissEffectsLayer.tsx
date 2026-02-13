import { useEffect, useState } from 'react';

export default function KissEffectsLayer() {
  const [kisses, setKisses] = useState<{ id: number; x: number; delay: number }[]>([]);
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number; delay: number }[]>([]);

  useEffect(() => {
    // Generate rising kiss emojis
    const kissArray = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 1000
    }));
    setKisses(kissArray);

    // Generate heart explosion
    const heartArray = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: 50 + (Math.random() - 0.5) * 60,
      y: 50 + (Math.random() - 0.5) * 60,
      delay: Math.random() * 500
    }));
    setHearts(heartArray);
  }, []);

  return (
    <div className="kiss-effects-layer">
      <div className="blush-glow-fill" />
      
      {kisses.map((kiss) => (
        <div
          key={kiss.id}
          className="rising-kiss"
          style={{
            left: `${kiss.x}%`,
            animationDelay: `${kiss.delay}ms`
          }}
        >
          💋
        </div>
      ))}

      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="exploding-heart"
          style={{
            left: `${heart.x}%`,
            top: `${heart.y}%`,
            animationDelay: `${heart.delay}ms`
          }}
        >
          ❤️
        </div>
      ))}
    </div>
  );
}
