import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
  hue: 'white' | 'cyan' | 'blue' | 'purple';
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

interface StarfieldCanvasProps {
  density?: number;
  intense?: boolean;
  className?: string;
}

export function StarfieldCanvas({
  density = 115,
  intense = false,
  className = '',
}: StarfieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const palette: Record<Star['hue'], string> = {
      white: '240, 248, 255',
      cyan: '103, 232, 249',
      blue: '96, 165, 250',
      purple: '196, 181, 253',
    };

    const hues: Star['hue'][] = ['white', 'white', 'white', 'cyan', 'blue', 'purple'];
    const starCount = Math.min(220, Math.round((width * height) / (intense ? 9500 : 15500)) + density / 2);

    const stars: Star[] = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * (intense ? 1.8 : 1.45) + 0.35,
      alpha: Math.random() * 0.65 + 0.2,
      twinkleSpeed: Math.random() * 0.016 + 0.005,
      phase: Math.random() * Math.PI * 2,
      hue: hues[Math.floor(Math.random() * hues.length)],
    }));

    const shootingStars: ShootingStar[] = [];
    let frameId = 0;
    let tick = 0;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      stars.forEach((star) => {
        if (star.x > width) star.x = Math.random() * width;
        if (star.y > height) star.y = Math.random() * height;
      });
    };

    window.addEventListener('resize', handleResize);

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      tick += 1;

      for (const star of stars) {
        const twinkle = prefersReducedMotion
          ? star.alpha
          : star.alpha * (0.55 + 0.45 * Math.sin(tick * star.twinkleSpeed + star.phase));

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${palette[star.hue]}, ${twinkle.toFixed(3)})`;
        ctx.fill();

        if (!prefersReducedMotion) {
          star.y -= intense ? 0.08 : 0.03;
          if (star.y < -4) {
            star.y = height + 4;
            star.x = Math.random() * width;
          }
        }
      }

      if (!prefersReducedMotion) {
        // Rare subtle shooting star
        if (Math.random() < (intense ? 0.012 : 0.004) && shootingStars.length < 2) {
          shootingStars.push({
            x: Math.random() * width * 0.8 + width * 0.1,
            y: Math.random() * height * 0.35,
            vx: 6 + Math.random() * 4,
            vy: 2.2 + Math.random() * 1.8,
            length: 75 + Math.random() * 55,
            life: 0,
            maxLife: 44 + Math.random() * 18,
          });
        }

        for (let i = shootingStars.length - 1; i >= 0; i -= 1) {
          const s = shootingStars[i];
          s.x += s.vx;
          s.y += s.vy;
          s.life += 1;

          const progress = s.life / s.maxLife;
          const opacity = Math.sin(progress * Math.PI) * 0.75;
          const grad = ctx.createLinearGradient(
            s.x,
            s.y,
            s.x - s.vx * (s.length / 8),
            s.y - s.vy * (s.length / 8)
          );
          grad.addColorStop(0, `rgba(103, 232, 249, ${opacity.toFixed(3)})`);
          grad.addColorStop(1, 'rgba(103, 232, 249, 0)');

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x - s.vx * (s.length / 8), s.y - s.vy * (s.length / 8));
          ctx.stroke();

          if (s.life >= s.maxLife) {
            shootingStars.splice(i, 1);
          }
        }

        frameId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [density, intense]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 h-full w-full ${className}`}
    />
  );
}
