"use client";

import { useEffect, useRef } from "react";

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    hue: number;
    alpha: number;
    size: number;
    decay: number;
}

export function CursorTrail() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particles = useRef<Particle[]>([]);
    const mouse = useRef({ x: -999, y: -999 });
    const hue = useRef(0);
    const rafId = useRef<number>(0);
    const active = useRef(false);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Size canvas to window
        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener("resize", resize);

        // Track mouse
        const onMove = (e: MouseEvent) => {
            mouse.current = { x: e.clientX, y: e.clientY };
            active.current = true;

            // Spawn 3 particles per frame of movement
            for (let i = 0; i < 3; i++) {
                hue.current = (hue.current + 4) % 360;
                particles.current.push({
                    x: e.clientX + (Math.random() - 0.5) * 8,
                    y: e.clientY + (Math.random() - 0.5) * 8,
                    vx: (Math.random() - 0.5) * 1.2,
                    vy: (Math.random() - 0.5) * 1.2 - 0.4,
                    hue: hue.current,
                    alpha: 0.85,
                    size: Math.random() * 5 + 3,
                    decay: Math.random() * 0.018 + 0.022,
                });
            }
        };
        window.addEventListener("mousemove", onMove);

        // Animation loop
        const draw = () => {
            rafId.current = requestAnimationFrame(draw);
            if (!active.current) return;

            // Clear canvas each frame — keeps it transparent so page content shows through
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Update & draw particles
            particles.current = particles.current.filter((p) => {
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.025;           // gentle gravity
                p.size *= 0.97;
                p.alpha -= p.decay;
                if (p.alpha <= 0 || p.size < 0.4) return false;

                ctx.beginPath();
                // Radial gradient per particle for glow
                const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
                grad.addColorStop(0, `hsla(${p.hue}, 100%, 70%, ${p.alpha})`);
                grad.addColorStop(1, `hsla(${p.hue}, 100%, 50%, 0)`);
                ctx.fillStyle = grad;
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();

                return true;
            });

            // Stop drawing when all particles gone
            if (particles.current.length === 0) active.current = false;
        };
        draw();

        return () => {
            window.removeEventListener("resize", resize);
            window.removeEventListener("mousemove", onMove);
            cancelAnimationFrame(rafId.current);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="pointer-events-none fixed inset-0 z-[9999]"
            aria-hidden="true"
        />
    );
}
