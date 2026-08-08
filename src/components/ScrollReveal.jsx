import React, { useEffect, useRef, useState } from 'react';

export default function ScrollReveal({
  children,
  direction = 'left', // 'left' | 'right' | 'up' | 'down'
  delay = 0,
  className = '',
  duration = 700,
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.15, // Triggers when 15% of component enters viewport
        rootMargin: '0px 0px -50px 0px',
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  // Compute initial off-screen transform based on direction
  const getInitialTransform = () => {
    switch (direction) {
      case 'left':
        return 'translateX(-80px) translateY(0px) rotate(-3deg)';
      case 'right':
        return 'translateX(80px) translateY(0px) rotate(3deg)';
      case 'up':
        return 'translateY(60px) translateX(0px)';
      case 'down':
        return 'translateY(-60px) translateX(0px)';
      default:
        return 'translateX(-80px)';
    }
  };

  return (
    <div
      ref={ref}
      className={`transition-all cubic-bezier(0.2, 0.8, 0.2, 1) ${className}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateX(0px) translateY(0px) rotate(0deg)' : getInitialTransform(),
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        willChange: 'transform, opacity',
      }}
    >
      {children}
    </div>
  );
}
