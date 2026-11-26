import { useEffect, useRef } from 'react';

export default function CosmicBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let stars = [];
    let shootingStars = [];
    let width = 0;
    let height = 0;

    const starPalette = ['#ffffff', '#e0f2fe', '#c7d2fe', '#bae6fd', '#f3e8ff'];

    const createStars = () => {
      const area = width * height;
      const count = Math.min(200, Math.max(70, Math.floor(area / 9500)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.45 + 0.35,
        alpha: Math.random() * 0.65 + 0.25,
        twinkleSpeed: Math.random() * 0.018 + 0.004,
        phase: Math.random() * Math.PI * 2,
        driftY: -(Math.random() * 0.08 + 0.015),
        driftX: (Math.random() - 0.5) * 0.03,
        color: starPalette[Math.floor(Math.random() * starPalette.length)],
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createStars();
    };

    const spawnShootingStar = () => {
      if (shootingStars.length >= 2) return;
      shootingStars.push({
        x: Math.random() * width * 0.8 + width * 0.1,
        y: Math.random() * height * 0.35,
        len: Math.random() * 80 + 70,
        speed: Math.random() * 6 + 7,
        opacity: 1,
      });
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    let tick = 0;
    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        s.phase += s.twinkleSpeed;
        s.x += s.driftX;
        s.y += s.driftY;

        if (s.y < -4) s.y = height + 4;
        if (s.x < -4) s.x = width + 4;
        if (s.x > width + 4) s.x = -4;

        const twinkle = 0.55 + 0.45 * Math.sin(s.phase);
        ctx.globalAlpha = Math.max(0.1, Math.min(1, s.alpha * twinkle));
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (tick % 320 === 0 && Math.random() < 0.7) {
        spawnShootingStar();
      }

      for (let i = shootingStars.length - 1; i >= 0; i -= 1) {
        const st = shootingStars[i];
        st.x += st.speed;
        st.y += st.speed * 0.48;
        st.opacity -= 0.018;

        if (st.opacity <= 0) {
          shootingStars.splice(i, 1);
          continue;
        }

        const grad = ctx.createLinearGradient(
          st.x,
          st.y,
          st.x - st.len,
          st.y - st.len * 0.48
        );
        grad.addColorStop(0, `rgba(165, 243, 252, ${st.opacity})`);
        grad.addColorStop(1, 'rgba(165, 243, 252, 0)');

        ctx.globalAlpha = 1;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(st.x - st.len, st.y - st.len * 0.48);
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      animationFrameId = window.requestAnimationFrame(render);
    };

    resize();
    window.addEventListener('resize', resize);

    if (prefersReducedMotion) {
      drawStatic();
    } else {
      animationFrameId = window.requestAnimationFrame(render);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-[#030614]"
    >
      {/* Deep cosmic nebula glows */}
      <div
        className="absolute -top-40 -left-32 w-[38rem] h-[38rem] rounded-full blur-[130px] opacity-35 animate-pulse-glow"
        style={{
          background:
            'radial-gradient(circle, rgba(56, 189, 248, 0.36) 0%, rgba(99, 102, 241, 0.18) 45%, transparent 72%)',
        }}
      />
      <div
        className="absolute top-[28%] -right-40 w-[42rem] h-[42rem] rounded-full blur-[140px] opacity-30 animate-pulse-glow"
        style={{
          animationDelay: '1.8s',
          background:
            'radial-gradient(circle, rgba(168, 85, 247, 0.35) 0%, rgba(79, 70, 229, 0.18) 50%, transparent 72%)',
        }}
      />
      <div
        className="absolute -bottom-48 left-1/4 w-[36rem] h-[36rem] rounded-full blur-[135px] opacity-25"
        style={{
          background:
            'radial-gradient(circle, rgba(45, 212, 191, 0.28) 0%, rgba(34, 211, 238, 0.14) 48%, transparent 72%)',
        }}
      />

      {/* Subtle celestial grid overlay */}
      <div className="absolute inset-0 cosmic-grid-overlay opacity-70" />

      {/* Animated starfield canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Vignette for contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, transparent 30%, rgba(3, 6, 20, 0.72) 100%)',
        }}
      />
    </div>
  );
}
