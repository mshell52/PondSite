import React from 'react';
import styles from './PondPhoto.module.css';

const PondPhoto: React.FC = () => {
  return (
    <section id="pond" className={styles.section}>
      <div className={styles.photoWrapper}>
        {/* Scenic illustration of Muscongus Pond, Maine */}
        <svg
          viewBox="0 0 1200 600"
          xmlns="http://www.w3.org/2000/svg"
          className={styles.pondSvg}
          aria-label="Scenic illustration of Muscongus Pond, Maine"
        >
          {/* Sky gradient */}
          <defs>
            <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#87CEEB" />
              <stop offset="40%" stopColor="#B0D8F0" />
              <stop offset="100%" stopColor="#d4eaf7" />
            </linearGradient>
            <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2a7a9a" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#1a4a6a" />
            </linearGradient>
            <linearGradient id="treeLine1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2d6a2d" />
              <stop offset="100%" stopColor="#1a3d1a" />
            </linearGradient>
            <linearGradient id="treeLine2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3a7a3a" />
              <stop offset="100%" stopColor="#254a25" />
            </linearGradient>
            <filter id="blur">
              <feGaussianBlur stdDeviation="3" />
            </filter>
          </defs>

          {/* Sky */}
          <rect width="1200" height="600" fill="url(#skyGrad)" />

          {/* Clouds */}
          <ellipse cx="200" cy="80" rx="80" ry="30" fill="white" fillOpacity="0.8" />
          <ellipse cx="260" cy="70" rx="60" ry="25" fill="white" fillOpacity="0.9" />
          <ellipse cx="150" cy="85" rx="50" ry="20" fill="white" fillOpacity="0.7" />

          <ellipse cx="700" cy="60" rx="90" ry="28" fill="white" fillOpacity="0.75" />
          <ellipse cx="770" cy="52" rx="65" ry="22" fill="white" fillOpacity="0.85" />
          <ellipse cx="640" cy="65" rx="55" ry="20" fill="white" fillOpacity="0.7" />

          <ellipse cx="1050" cy="90" rx="70" ry="26" fill="white" fillOpacity="0.7" />
          <ellipse cx="1110" cy="82" rx="55" ry="20" fill="white" fillOpacity="0.8" />

          {/* Far treeline (lighter, bluer) */}
          {[...Array(40)].map((_, i) => {
            const x = i * 32 - 10;
            const h = 80 + Math.sin(i * 1.7) * 25 + Math.cos(i * 0.9) * 15;
            const y = 280 - h;
            return (
              <polygon
                key={`far-tree-${i}`}
                points={`${x},${y} ${x + 16},${280} ${x + 32},${y}`}
                fill="#4a7a6a"
                fillOpacity="0.5"
              />
            );
          })}

          {/* Near treeline left */}
          {[...Array(18)].map((_, i) => {
            const x = i * 38 - 5;
            const h = 130 + Math.sin(i * 2.1) * 35 + Math.cos(i * 1.3) * 20;
            const y = 310 - h;
            return (
              <g key={`left-tree-${i}`}>
                <rect x={x + 14} y={310 - 30} width="8" height="30" fill="#4a3020" />
                <polygon
                  points={`${x},${y + 60} ${x + 19},${y} ${x + 38},${y + 60}`}
                  fill="url(#treeLine1)"
                />
                <polygon
                  points={`${x + 2},${y + 95} ${x + 19},${y + 30} ${x + 36},${y + 95}`}
                  fill="url(#treeLine2)"
                />
              </g>
            );
          })}

          {/* Near treeline right */}
          {[...Array(18)].map((_, i) => {
            const x = 530 + i * 40;
            const h = 120 + Math.sin(i * 1.8) * 40 + Math.cos(i * 1.1) * 18;
            const y = 310 - h;
            return (
              <g key={`right-tree-${i}`}>
                <rect x={x + 14} y={310 - 30} width="8" height="30" fill="#4a3020" />
                <polygon
                  points={`${x},${y + 60} ${x + 20},${y} ${x + 40},${y + 60}`}
                  fill="url(#treeLine1)"
                />
                <polygon
                  points={`${x + 2},${y + 95} ${x + 20},${y + 30} ${x + 38},${y + 95}`}
                  fill="url(#treeLine2)"
                />
              </g>
            );
          })}

          {/* Water */}
          <path
            d="M0,310 Q200,295 400,310 Q600,325 800,310 Q1000,295 1200,310 L1200,600 L0,600 Z"
            fill="url(#waterGrad)"
          />

          {/* Water shimmer / reflections */}
          {[...Array(12)].map((_, i) => (
            <ellipse
              key={`shimmer-${i}`}
              cx={80 + i * 100}
              cy={360 + (i % 3) * 30}
              rx={20 + (i % 5) * 8}
              ry="3"
              fill="white"
              fillOpacity={0.1 + (i % 4) * 0.05}
            />
          ))}

          {/* Dock */}
          <rect x="520" y="300" width="10" height="60" fill="#8B6914" />
          <rect x="550" y="300" width="10" height="60" fill="#8B6914" />
          <rect x="505" y="298" width="70" height="8" fill="#A07820" rx="2" />
          <rect x="505" y="310" width="70" height="3" fill="#A07820" />
          <rect x="505" y="322" width="70" height="3" fill="#A07820" />

          {/* Small rowboat */}
          <path d="M440,335 Q455,330 470,335 L468,345 Q455,350 442,345 Z" fill="#c07830" />
          <line x1="455" y1="332" x2="455" y2="320" stroke="#8B6914" strokeWidth="1.5" />
          <line x1="455" y1="325" x2="475" y2="315" stroke="#c0c8d0" strokeWidth="1" strokeOpacity="0.6" />

          {/* Loon on water */}
          <ellipse cx="320" cy="340" rx="14" ry="7" fill="#1a1a2a" />
          <circle cx="330" cy="334" r="7" fill="#1a1a2a" />
          <ellipse cx="332" cy="333" rx="3" ry="1.5" fill="#c8c8c8" />
          <circle cx="334" cy="332" r="1" fill="#ff4444" />

          {/* Mountain/hill silhouette in far background */}
          <path
            d="M0,200 Q150,160 300,180 Q450,200 600,170 Q750,140 900,175 Q1050,200 1200,185 L1200,280 L0,280 Z"
            fill="#3a5a3a"
            fillOpacity="0.25"
          />

          {/* Foreground shoreline grass */}
          <path
            d="M0,590 Q300,570 600,580 Q900,590 1200,575 L1200,600 L0,600 Z"
            fill="#2d5a1a"
          />

          {/* Grass blades */}
          {[...Array(30)].map((_, i) => {
            const x = i * 42 + 10;
            return (
              <g key={`grass-${i}`}>
                <path d={`M${x},600 Q${x - 6},${575 - (i % 5) * 6} ${x - 2},${565 - (i % 4) * 8}`} stroke="#3a7a1a" strokeWidth="2" fill="none" />
                <path d={`M${x + 12},600 Q${x + 18},${578 - (i % 4) * 6} ${x + 14},${568 - (i % 3) * 7}`} stroke="#4a8a2a" strokeWidth="2" fill="none" />
              </g>
            );
          })}

          {/* Caption band */}
          <rect x="0" y="550" width="1200" height="50" fill="rgba(10,25,18,0.55)" />
          <text x="600" y="581" textAnchor="middle" fill="rgba(255,255,255,0.85)" fontSize="15" fontFamily="Georgia, serif" letterSpacing="3">
            MUSCONGUS POND · WASHINGTON, MAINE
          </text>
        </svg>
      </div>

      <div className={styles.caption}>
        <div className={styles.captionInner}>
          <blockquote>
            "The pond is our common ground — a place where generations have gathered,
            where the loon's call echoes at dusk, and where we remember what matters most."
          </blockquote>
          <cite>— Member since 1978</cite>
        </div>
      </div>
    </section>
  );
};

export default PondPhoto;
