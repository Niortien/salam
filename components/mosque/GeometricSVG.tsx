'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

// SVG 8-pointed star computed points (viewBox 1000x1000, center 500,500)
const STAR_PATH =
  'M 900,500 L 652.5,562.9 L 782.8,782.8 L 562.9,652.5 L 500,900 L 437.1,652.5 L 217.2,782.8 L 347.5,562.9 L 100,500 L 347.5,437.1 L 217.2,217.2 L 437.1,347.5 L 500,100 L 562.9,347.5 L 782.8,217.2 L 652.5,437.1 Z';

const INNER_OCT = '652.5,562.9 562.9,652.5 437.1,652.5 347.5,562.9 347.5,437.1 437.1,347.5 562.9,347.5 652.5,437.1';

const RADIAL_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

export function GeometricSVG({
  className,
  color = 'currentColor',
  animate = true,
  id = 'geo',
}: {
  className?: string;
  color?: string;
  animate?: boolean;
  id?: string;
}) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!animate || !svgRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });

      // Expand clip circle to reveal everything
      tl.to(`#${id}-clip-circle`, {
        attr: { r: 550 },
        duration: 2.8,
        ease: 'power2.inOut',
      });

      // Stagger the inner geometric elements
      tl.from(`.${id}-elem`, {
        opacity: 0,
        stagger: { each: 0.12, from: 'center' },
        duration: 0.8,
        ease: 'power2.out',
      }, 0.4);

    }, svgRef);

    return () => ctx.revert();
  }, [animate, id]);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 1000 1000"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <clipPath id={`${id}-clip`}>
          <circle id={`${id}-clip-circle`} cx="500" cy="500" r={animate ? 0 : 550} />
        </clipPath>
      </defs>

      <g clipPath={`url(#${id}-clip)`}>
        {/* Outer circle */}
        <circle
          className={`${id}-elem`}
          cx="500" cy="500" r="490"
          fill="none"
          stroke={color} strokeOpacity="0.12" strokeWidth="0.8"
        />

        {/* Radial lines */}
        {RADIAL_ANGLES.map((angle) => {
          const rad = (angle * Math.PI) / 180;
          return (
            <line
              key={angle}
              className={`${id}-elem`}
              x1="500" y1="500"
              x2={(500 + 490 * Math.cos(rad)).toFixed(2)}
              y2={(500 + 490 * Math.sin(rad)).toFixed(2)}
              stroke={color} strokeOpacity="0.08" strokeWidth="0.5"
            />
          );
        })}

        {/* Intermediate octagon ring */}
        {[1, 0.72, 0.44].map((scale, i) => (
          <circle
            key={i}
            className={`${id}-elem`}
            cx="500" cy="500"
            r={(490 * scale).toFixed(1)}
            fill="none"
            stroke={color}
            strokeOpacity={0.07 + i * 0.04}
            strokeWidth="0.5"
          />
        ))}

        {/* Main 8-pointed star */}
        <path
          className={`${id}-elem`}
          d={STAR_PATH}
          fill="none"
          stroke={color} strokeOpacity="0.25" strokeWidth="1"
        />

        {/* Inner octagon */}
        <polygon
          className={`${id}-elem`}
          points={INNER_OCT}
          fill="none"
          stroke={color} strokeOpacity="0.18" strokeWidth="0.8"
        />

        {/* Diagonal cross inside octagon */}
        {[
          [652.5, 562.9, 347.5, 437.1],
          [562.9, 652.5, 437.1, 347.5],
          [437.1, 652.5, 562.9, 347.5],
          [347.5, 562.9, 652.5, 437.1],
        ].map(([x1, y1, x2, y2], i) => (
          <line
            key={`d-${i}`}
            className={`${id}-elem`}
            x1={x1} y1={y1} x2={x2} y2={y2}
            stroke={color} strokeOpacity="0.1" strokeWidth="0.4"
          />
        ))}

        {/* Center ring */}
        <circle
          className={`${id}-elem`}
          cx="500" cy="500" r="18"
          fill="none"
          stroke={color} strokeOpacity="0.4" strokeWidth="1.5"
        />
        <circle
          className={`${id}-elem`}
          cx="500" cy="500" r="4"
          fill={color} fillOpacity="0.3"
        />
      </g>
    </svg>
  );
}
