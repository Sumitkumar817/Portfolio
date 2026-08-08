import React, { useEffect, useRef } from 'react';

export default function Canvas3D() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Mouse coordinates tracking
    let mouse = { x: width / 2, y: height / 2, targetX: width / 2, targetY: height / 2 };

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Create 3D particles
    const particleCount = Math.min(Math.floor(width / 10), 140);
    const particles = [];
    const focalLength = 400;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: (Math.random() - 0.5) * width * 2,
        y: (Math.random() - 0.5) * height * 2,
        z: Math.random() * focalLength * 2,
        size: Math.random() * 1.8 + 0.6,
        color: Math.random() > 0.3 ? 'rgba(168, 85, 247, ' : 'rgba(124, 58, 237, ',
        baseAlpha: Math.random() * 0.7 + 0.3,
        speedZ: Math.random() * 0.6 + 0.2,
      });
    }

    // 3D Geometric Shape 1: Rotating 3D Wireframe Icosahedron / Cubes
    function create3DCube(size) {
      const vertices = [
        { x: -size, y: -size, z: -size },
        { x: size, y: -size, z: -size },
        { x: size, y: size, z: -size },
        { x: -size, y: size, z: -size },
        { x: -size, y: -size, z: size },
        { x: size, y: -size, z: size },
        { x: size, y: size, z: size },
        { x: -size, y: size, z: size },
      ];
      const edges = [
        [0, 1], [1, 2], [2, 3], [3, 0],
        [4, 5], [5, 6], [6, 7], [7, 4],
        [0, 4], [1, 5], [2, 6], [3, 7],
      ];
      return { vertices, edges };
    }

    const shape1 = create3DCube(90);
    const shape2 = create3DCube(140);

    let rotX1 = 0, rotY1 = 0, rotZ1 = 0;
    let rotX2 = 0, rotY2 = 0, rotZ2 = 0;

    // Helper: 3D rotation and projection onto 2D canvas
    function project3D(v, rx, ry, rz, cx, cy) {
      // Rotate X
      let y1 = v.y * Math.cos(rx) - v.z * Math.sin(rx);
      let z1 = v.y * Math.sin(rx) + v.z * Math.cos(rx);
      let x1 = v.x;

      // Rotate Y
      let x2 = x1 * Math.cos(ry) + z1 * Math.sin(ry);
      let z2 = -x1 * Math.sin(ry) + z1 * Math.cos(ry);
      let y2 = y1;

      // Rotate Z
      let x3 = x2 * Math.cos(rz) - y2 * Math.sin(rz);
      let y3 = x2 * Math.sin(rz) + y2 * Math.cos(rz);
      let z3 = z2;

      // Perspective projection
      const scale = focalLength / (focalLength + z3 + 300);
      return {
        x: x3 * scale + cx,
        y: y3 * scale + cy,
        scale: scale,
      };
    }

    // Render loop
    const render = () => {
      // Smooth mouse interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // Render 3D Starfield Particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.z -= p.speedZ;
        if (p.z <= 0) {
          p.z = focalLength * 2;
          p.x = (Math.random() - 0.5) * width * 2;
          p.y = (Math.random() - 0.5) * height * 2;
        }

        // Parallax shift based on cursor position
        const parallaxX = (mouse.x - width / 2) * 0.1 * (1 - p.z / (focalLength * 2));
        const parallaxY = (mouse.y - height / 2) * 0.1 * (1 - p.z / (focalLength * 2));

        const scale = focalLength / (focalLength + p.z);
        const px = (p.x + parallaxX) * scale + width / 2;
        const py = (p.y + parallaxY) * scale + height / 2;

        if (px >= 0 && px <= width && py >= 0 && py <= height) {
          const size = Math.max(0.1, p.size * scale);
          const alpha = p.baseAlpha * (1 - p.z / (focalLength * 2));
          ctx.fillStyle = `${p.color}${alpha})`;
          ctx.beginPath();
          ctx.arc(px, py, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Render 3D Floating Geometry 1 (Top Right)
      rotX1 += 0.004;
      rotY1 += 0.007;
      rotZ1 += 0.002;
      const center1X = width * 0.85 + (mouse.x - width / 2) * 0.03;
      const center1Y = height * 0.25 + (mouse.y - height / 2) * 0.03;

      const projectedShape1 = shape1.vertices.map((v) =>
        project3D(v, rotX1, rotY1, rotZ1, center1X, center1Y)
      );

      ctx.strokeStyle = 'rgba(168, 85, 247, 0.18)';
      ctx.lineWidth = 1.2;
      shape1.edges.forEach(([i, j]) => {
        const p1 = projectedShape1[i];
        const p2 = projectedShape1[j];
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      });

      // Render 3D Floating Geometry 2 (Bottom Left)
      rotX2 += 0.003;
      rotY2 -= 0.005;
      rotZ2 += 0.004;
      const center2X = width * 0.15 + (mouse.x - width / 2) * 0.02;
      const center2Y = height * 0.75 + (mouse.y - height / 2) * 0.02;

      const projectedShape2 = shape2.vertices.map((v) =>
        project3D(v, rotX2, rotY2, rotZ2, center2X, center2Y)
      );

      ctx.strokeStyle = 'rgba(124, 58, 237, 0.15)';
      ctx.lineWidth = 1;
      shape2.edges.forEach(([i, j]) => {
        const p1 = projectedShape2[i];
        const p2 = projectedShape2[j];
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-80"
    />
  );
}
