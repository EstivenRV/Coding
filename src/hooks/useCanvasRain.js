import { useEffect } from 'react';

export const useCanvasRain = (canvasRef) => {
  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const fontSize = isMobile ? 14 : 16;
    const targetFps = isMobile ? 14 : 24;
    const frameInterval = 1000 / targetFps;

    const pastels = ['#78A0D2', '#AA96D7', '#78C3A5', '#E6A582'];
    const rainColor = pastels[Math.floor(Math.random() * pastels.length)];

    let dpr, cols, drops, w, h, step;
    let lastTime = 0;
    let rafId = null;

    const setup = () => {
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      step = fontSize * (isMobile ? 1.7 : 1.4);
      cols = Math.ceil(w / step);
      drops = new Array(cols).fill(0).map(() => Math.random() * (h / fontSize));
    };

    setup();
    ctx.font = fontSize + 'px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textBaseline = 'top';

    const draw = (now) => {
      if (now - lastTime < frameInterval) {
        rafId = requestAnimationFrame(draw);
        return;
      }
      lastTime = now;

      ctx.fillStyle = 'rgba(255,255,255,0.16)';
      ctx.fillRect(0, 0, w, h);

      ctx.globalAlpha = 0.52;
      ctx.fillStyle = rainColor;
      for (let i = 0; i < cols; i++) {
        const ch = Math.random() < 0.5 ? '0' : '1';
        ctx.fillText(ch, i * step, drops[i] * fontSize);
        if (drops[i] * fontSize > h && Math.random() > 0.975) drops[i] = 0;
        drops[i] += 0.45;
      }
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    const handleResize = () => setup();
    window.addEventListener('resize', handleResize);

    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          if (!rafId) rafId = requestAnimationFrame(draw);
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      }
    }, { threshold: 0 });
    io.observe(canvas);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      io.disconnect();
    };
  }, [canvasRef]);
};