import { useEffect, useRef } from 'react';

interface ParticleLayerProps {
  intensity: 'normal' | 'overload';
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  type: 'heart' | 'snow' | 'pizza' | 'sparkle';
  opacity: number;
  rotation: number;
  rotationSpeed: number;
}

export default function ParticleLayer({ intensity }: ParticleLayerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize particles
    const initParticles = () => {
      particlesRef.current = [];
      const particleCount = 25;
      
      for (let i = 0; i < particleCount; i++) {
        const types: Particle['type'][] = ['heart', 'heart', 'heart', 'snow', 'snow', 'sparkle', 'sparkle'];
        if (Math.random() < 0.1) types.push('pizza');
        
        particlesRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: -0.2 - Math.random() * 0.3,
          size: 12 + Math.random() * 8,
          type: types[Math.floor(Math.random() * types.length)],
          opacity: 0.3 + Math.random() * 0.4,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.02
        });
      }
    };
    initParticles();

    const drawParticle = (particle: Particle) => {
      ctx.save();
      ctx.translate(particle.x, particle.y);
      ctx.rotate(particle.rotation);
      ctx.globalAlpha = particle.opacity;
      ctx.font = `${particle.size}px Arial`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const emoji = {
        heart: '💕',
        snow: '❄️',
        pizza: '🍕',
        sparkle: '✨'
      }[particle.type];

      ctx.fillText(emoji, 0, 0);
      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const speedMultiplier = intensity === 'overload' ? 3 : 1;

      particlesRef.current.forEach((particle) => {
        particle.x += particle.vx * speedMultiplier;
        particle.y += particle.vy * speedMultiplier;
        particle.rotation += particle.rotationSpeed * speedMultiplier;

        // Wrap around
        if (particle.y < -50) particle.y = canvas.height + 50;
        if (particle.x < -50) particle.x = canvas.width + 50;
        if (particle.x > canvas.width + 50) particle.x = -50;

        drawParticle(particle);
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationFrameRef.current !== undefined) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [intensity]);

  return <canvas ref={canvasRef} className="particle-canvas" />;
}
