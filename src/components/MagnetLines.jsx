import React, { useState, useRef, useEffect } from "react";
import "./MagnetLines.css";

const MagnetLines = ({ lineCount = 8, color = "#3b82f6", height = 400 }) => {
  const containerRef = useRef(null);
  const [lines, setLines] = useState([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const initialLines = Array.from({ length: lineCount }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: (i / lineCount) * 100,
      baseY: (i / lineCount) * 100,
    }));
    setLines(initialLines);
  }, [lineCount]);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setMousePos({ x, y });

    setLines((prevLines) =>
      prevLines.map((line) => {
        const distance = Math.sqrt(
          Math.pow(x - line.x, 2) + Math.pow(y - line.baseY, 2)
        );

        const magnetStrength = Math.max(0, 1 - distance / 50);
        const offsetY = (y - line.baseY) * magnetStrength * 0.3;

        return {
          ...line,
          y: line.baseY + offsetY,
        };
      })
    );
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setLines((prevLines) =>
      prevLines.map((line) => ({
        ...line,
        y: line.baseY,
      }))
    );
  };

  return (
    <div
      ref={containerRef}
      className="magnet-lines-container"
      style={{ height: `${height}px` }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={handleMouseLeave}
    >
      <svg className="magnet-lines-svg">
        {lines.map((line) => (
          <line
            key={line.id}
            x1="0%"
            y1={`${line.y}%`}
            x2="100%"
            y2={`${line.y}%`}
            stroke={color}
            strokeWidth="2"
            opacity="0.6"
            style={{
              transition: "all 0.3s ease-out",
            }}
          />
        ))}
        {isHovering && (
          <circle
            cx={`${mousePos.x}%`}
            cy={`${mousePos.y}%`}
            r="8"
            fill={color}
            opacity="0.5"
            style={{
              transition: "all 0.15s",
            }}
          />
        )}
      </svg>
    </div>
  );
};

export default MagnetLines;
