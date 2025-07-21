'use client';

import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
  type: 'dust' | 'gas' | 'star';
}

export default function NebulaAnimation() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isActive, setIsActive] = useState(true);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    if (!isActive) return;
    // Create initial particles
    const initialParticles: Particle[] = Array.from({ length: 50 }, (_, i) => {
      const type = Math.random() < 0.6 ? 'dust' : Math.random() < 0.8 ? 'gas' : 'star';
      const colors = {
        dust: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57'],
        gas: ['#a8e6cf', '#dcedc1', '#ffd3b6', '#ffaaa5', '#ff8b94'],
        star: ['#ffffff', '#fffacd', '#f0e68c', '#ffd700', '#ffa500']
      };
      
      return {
        id: i,
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: type === 'star' ? 1 + Math.random() * 2 : 2 + Math.random() * 6,
        opacity: type === 'star' ? 0.8 + Math.random() * 0.2 : 0.3 + Math.random() * 0.4,
        color: colors[type][Math.floor(Math.random() * colors[type].length)],
        type
      };
    });

    setParticles(initialParticles);

    const animate = () => {
      setParticles(prevParticles => 
        prevParticles.map(particle => {
          // Update position with velocity
          let newX = particle.x + particle.vx;
          let newY = particle.y + particle.vy;
          let newVx = particle.vx;
          let newVy = particle.vy;

          // Wrap around edges
          if (newX < 0) newX = window.innerWidth;
          if (newX > window.innerWidth) newX = 0;
          if (newY < 0) newY = window.innerHeight;
          if (newY > window.innerHeight) newY = 0;

          // Add subtle random movement
          if (Math.random() < 0.1) {
            newVx += (Math.random() - 0.5) * 0.1;
            newVy += (Math.random() - 0.5) * 0.1;
          }

          // Limit velocity
          newVx = Math.max(-1, Math.min(1, newVx));
          newVy = Math.max(-1, Math.min(1, newVy));

          return {
            ...particle,
            x: newX,
            y: newY,
            vx: newVx,
            vy: newVy,
          };
        })
      );
    };

    const interval = setInterval(animate, 50);
    return () => clearInterval(interval);
  }, [isActive]);

  const toggleAnimation = () => {
    setIsActive((prev) => !prev);
  };

  if (!hasMounted) return null;

  return (
    <>
      {/* Star Toggle Button */}
      <button
        onClick={toggleAnimation}
        aria-label={isActive ? 'Hide Nebula' : 'Show Nebula'}
        className="fixed top-6 right-6 z-[100] bg-transparent hover:scale-110 transition-transform p-2 rounded-full focus:outline-none shadow-lg border-2 border-white"
        style={{ pointerEvents: 'auto' }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill={isActive ? '#ffd700' : '#a0a0a0'}
          stroke="none"
        >
          <path d="M12 2.5l2.92 6.26 6.88.6c.41.04.58.54.25.81l-5.24 4.5 1.56 6.73c.09.4-.34.72-.7.52L12 18.27l-5.67 3.15c-.36.2-.79-.12-.7-.52l1.56-6.73-5.24-4.5a.5.5 0 01.25-.81l6.88-.6L12 2.5z"/>
        </svg>
      </button>

      {/* Nebula Particles */}
      {isActive && (
        <div className="fixed inset-0 pointer-events-none z-40">
          {/* Background nebula glow */}
          <div className="absolute inset-0 bg-gradient-radial from-purple-900/20 via-transparent to-transparent" />
          
          {particles.map(particle => (
            <div
              key={particle.id}
              className="absolute"
              style={{
                left: particle.x,
                top: particle.y,
                transform: 'translate(-50%, -50%)',
                opacity: particle.opacity,
              }}
            >
              {particle.type === 'star' ? (
                // Star particles
                <div
                  className="relative"
                  style={{
                    width: particle.size * 2,
                    height: particle.size * 2,
                  }}
                >
                  {/* Star core */}
                  <div
                    className="absolute inset-0 rounded-full"
                    style={{
                      backgroundColor: particle.color,
                      boxShadow: `0 0 ${particle.size * 3}px ${particle.color}`,
                    }}
                  />
                  {/* Star rays */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `radial-gradient(circle, ${particle.color} 0%, transparent 70%)`,
                      animation: 'twinkle 2s ease-in-out infinite alternate',
                    }}
                  />
                </div>
              ) : particle.type === 'gas' ? (
                // Gas cloud particles
                <div
                  className="relative"
                  style={{
                    width: particle.size * 2,
                    height: particle.size * 2,
                  }}
                >
                  <div
                    className="absolute inset-0 rounded-full blur-sm"
                    style={{
                      backgroundColor: particle.color,
                      opacity: 0.6,
                      filter: 'blur(2px)',
                    }}
                  />
                  <div
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: `radial-gradient(circle, ${particle.color}40 0%, transparent 70%)`,
                    }}
                  />
                </div>
              ) : (
                // Dust particles
                <div
                  className="relative"
                  style={{
                    width: particle.size,
                    height: particle.size,
                  }}
                >
                  <div
                    className="absolute inset-0 rounded-full"
                    style={{
                      backgroundColor: particle.color,
                      boxShadow: `0 0 ${particle.size}px ${particle.color}40`,
                    }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      {/* CSS for twinkling animation */}
      <style jsx>{`
        @keyframes twinkle {
          0% { opacity: 0.3; }
          100% { opacity: 1; }
        }
      `}</style>
    </>
  );
} 