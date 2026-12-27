import { useEffect, useRef } from 'react';

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  angle: number;
  spin: number;
  swayAmp: number;
  swaySpeed: number;
  swayPhase: number;
  color: string;
  opacity: number;
  flip: number;
  flipSpeed: number;
  isBurst?: boolean;
}

const ALL_ROSE_COLORS = [
  '#A92646', // Vermelho rubi
  '#D96B84', // Rosa chá
  '#F2B8C6', // Rosa claro
  '#FBF3EE', // Branco pérola
  '#DFC38C', // Dourado champanhe
  '#E89B84', // Coral pêssego
  '#C8A8D8', // Lilás suave
  '#E9C86E', // Amarelo suave
];

interface PetalCanvasProps {
  enabled: boolean;
  burstColors?: string[];
  burstKey: number;
}

export function PetalCanvas({ enabled, burstColors, burstKey }: PetalCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const petalsRef = useRef<Petal[]>([]);
  const burstKeyRef = useRef<number>(burstKey);

  useEffect(() => {
    if (!enabled || burstKey === burstKeyRef.current) return;
    burstKeyRef.current = burstKey;
    const width = window.innerWidth;
    const palette =
      burstColors && burstColors.length > 0 ? burstColors : ALL_ROSE_COLORS;

    for (let i = 0; i < 24; i += 1) {
      petalsRef.current.push({
        x: Math.random() * width,
        y: -20 - Math.random() * 160,
        size: 7 + Math.random() * 9,
        speedY: 1.0 + Math.random() * 1.4,
        speedX: (Math.random() - 0.5) * 0.8,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.035,
        swayAmp: 0.4 + Math.random() * 1.0,
        swaySpeed: 0.012 + Math.random() * 0.018,
        swayPhase: Math.random() * Math.PI * 2,
        color: palette[Math.floor(Math.random() * palette.length)],
        opacity: 0.65 + Math.random() * 0.3,
        flip: Math.random() * Math.PI,
        flipSpeed: 0.018 + Math.random() * 0.025,
        isBurst: true,
      });
    }
  }, [burstKey, burstColors, enabled]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!enabled || prefersReducedMotion) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const createPetal = (startY?: number): Petal => ({
      x: Math.random() * width,
      y: typeof startY === 'number' ? startY : -20 - Math.random() * 100,
      size: 6.5 + Math.random() * 7.5,
      speedY: 0.55 + Math.random() * 0.85,
      speedX: (Math.random() - 0.5) * 0.4,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.02,
      swayAmp: 0.35 + Math.random() * 0.85,
      swaySpeed: 0.01 + Math.random() * 0.015,
      swayPhase: Math.random() * Math.PI * 2,
      color: ALL_ROSE_COLORS[Math.floor(Math.random() * ALL_ROSE_COLORS.length)],
      opacity: 0.42 + Math.random() * 0.36,
      flip: Math.random() * Math.PI,
      flipSpeed: 0.012 + Math.random() * 0.02,
    });

    const baseCount = width < 768 ? 18 : 30;
    if (petalsRef.current.length === 0) {
      petalsRef.current = Array.from({ length: baseCount }, () =>
        createPetal(Math.random() * height)
      );
    }

    const drawPetal = (p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      const scaleY = 0.45 + Math.abs(Math.cos(p.flip)) * 0.55;
      ctx.scale(1, scaleY);
      ctx.globalAlpha = p.opacity;

      // Sculpted organic rose petal silhouette
      const s = p.size;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * 0.95, -s * 0.85, s * 1.1, s * 0.35, 0, s);
      ctx.bezierCurveTo(-s * 1.1, s * 0.35, -s * 0.95, -s * 0.85, 0, -s);
      ctx.closePath();

      ctx.fillStyle = p.color;
      ctx.fill();

      // Delicate translucent petal rim highlight
      ctx.strokeStyle = 'rgba(255, 250, 246, 0.35)';
      ctx.lineWidth = 0.6;
      ctx.stroke();

      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const nextPetals: Petal[] = [];
      for (const p of petalsRef.current) {
        p.swayPhase += p.swaySpeed;
        p.x += p.speedX + Math.sin(p.swayPhase) * p.swayAmp;
        p.y += p.speedY;
        p.angle += p.spin;
        p.flip += p.flipSpeed;

        if (p.y > height + 30) {
          if (!p.isBurst) {
            nextPetals.push(createPetal(-20));
          }
          continue;
        }

        if (p.x < -30) p.x = width + 25;
        if (p.x > width + 30) p.x = -25;

        drawPetal(p);
        nextPetals.push(p);
      }

      // Maintain steady ambient petal count
      while (nextPetals.filter((pt) => !pt.isBurst).length < baseCount) {
        nextPetals.push(createPetal(-20));
      }

      petalsRef.current = nextPetals;
      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, [enabled]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40"
    />
  );
}
