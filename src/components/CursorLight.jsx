import React, { useEffect, useState } from 'react';

export default function CursorLight() {
  const [pos, setPos] = useState({ x: -200, y: -200 });

  useEffect(() => {
    let animationFrameId;

    const handleMouseMove = (e) => {
      // Smooth tracking using requestAnimationFrame
      animationFrameId = requestAnimationFrame(() => {
        setPos({ x: e.clientX, y: e.clientY });
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 transition-opacity duration-500 hidden sm:block"
      style={{
        background: `radial-gradient(600px circle at ${pos.x}px ${pos.y}px, rgba(168, 85, 247, 0.07), rgba(124, 58, 237, 0.03) 40%, transparent 80%)`,
      }}
    />
  );
}
