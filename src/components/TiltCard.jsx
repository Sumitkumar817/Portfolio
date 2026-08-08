import React, { useRef, useState } from 'react';

export default function TiltCard({
  children,
  className = '',
  maxTilt = 15,
  scale = 1.04,
  glare = true,
  variant = 'tilt', // 'tilt' | 'lift' | 'flip' | 'float' | 'twist'
}) {
  const cardRef = useRef(null);
  const [style, setStyle] = useState({});
  const [glareStyle, setGlareStyle] = useState({});

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Normalized cursor position from center (-1 to 1)
    const mouseX = (e.clientX - rect.left - width / 2) / (width / 2);
    const mouseY = (e.clientY - rect.top - height / 2) / (height / 2);

    let transform = '';

    if (variant === 'tilt') {
      const rotateX = -mouseY * maxTilt;
      const rotateY = mouseX * maxTilt;
      transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`;
    } else if (variant === 'lift') {
      const rotateX = -mouseY * (maxTilt * 0.6);
      const rotateY = mouseX * (maxTilt * 0.6);
      transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -12px, 35px) scale3d(1.05, 1.05, 1.05)`;
    } else if (variant === 'twist') {
      const rotateX = mouseY * maxTilt;
      const rotateY = -mouseX * maxTilt;
      const rotateZ = mouseX * 4;
      transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) rotateZ(${rotateZ.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`;
    } else if (variant === 'float') {
      const translateY = -Math.abs(mouseY) * 10 - 8;
      const rotateY = mouseX * (maxTilt * 0.8);
      transform = `perspective(1000px) translateY(${translateY}px) rotateY(${rotateY.toFixed(2)}deg) translateZ(25px) scale3d(1.04, 1.04, 1.04)`;
    } else if (variant === 'flip') {
      const rotateY = mouseX * 25;
      transform = `perspective(1000px) rotateY(${rotateY.toFixed(2)}deg) translateZ(30px) scale3d(1.05, 1.05, 1.05)`;
    }

    setStyle({
      transform,
      transition: 'transform 0.12s ease-out',
    });

    if (glare) {
      setGlareStyle({
        background: `radial-gradient(circle at ${((mouseX + 1) * 50).toFixed(1)}% ${((mouseY + 1) * 50).toFixed(1)}%, rgba(255, 255, 255, 0.18) 0%, rgba(168, 85, 247, 0.08) 40%, transparent 80%)`,
        opacity: 1,
      });
    }
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) rotateZ(0deg) translate3d(0, 0, 0) scale3d(1, 1, 1)',
      transition: 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
    });
    setGlareStyle({
      opacity: 0,
      transition: 'opacity 0.5s ease-out',
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={`relative preserve-3d transition-shadow duration-300 ${className}`}
    >
      {children}
      {glare && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] z-30 transition-opacity duration-300"
          style={glareStyle}
        />
      )}
    </div>
  );
}
