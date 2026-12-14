import React from 'react';

/**
 * PushPin Component
 * Supports multiple realistic styles:
 * - 'thumbtack': Chunky translucent acrylic pushpin with wide top disc, sculpted waist, flared base & glowing shadow.
 * - 'sphere': 3D glossy pearl/marble sphere pin with metallic needle.
 * - 'clip': Modern metallic paperclip.
 */
const PushPin = ({ color = 'orange', variant = 'thumbtack', className = '' }) => {
  const configs = {
    orange: {
      light: '#fdba74',
      main: '#f97316',
      dark: '#c2410c',
      deep: '#7c2d12',
      glow: 'rgba(249, 115, 22, 0.5)',
      id: 'pin-orange'
    },
    blue: {
      light: '#93c5fd',
      main: '#3b82f6',
      dark: '#1d4ed8',
      deep: '#172554',
      glow: 'rgba(37, 99, 235, 0.5)',
      id: 'pin-blue'
    },
    purple: {
      light: '#c084fc',
      main: '#9333ea',
      dark: '#7e22ce',
      deep: '#3b0764',
      glow: 'rgba(147, 51, 234, 0.5)',
      id: 'pin-purple'
    },
    brand: {
      light: '#818cf8',
      main: '#4338ca',
      dark: '#262262',
      deep: '#1a1744',
      glow: 'rgba(38, 34, 98, 0.5)',
      id: 'pin-brand'
    }
  };

  const c = configs[color] || configs.orange;

  // 1. SPHERE / BALL PIN (Glossy Pearl / Marble Map Pin)
  if (variant === 'sphere') {
    return (
      <div className={`relative inline-block pointer-events-none ${className}`} style={{ width: '48px', height: '52px' }}>
        <svg width="48" height="52" viewBox="0 0 48 52" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full overflow-visible">
          <defs>
            <radialGradient id={`${c.id}-sphere-head`} cx="30%" cy="26%" r="72%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="18%" stopColor={c.light} />
              <stop offset="60%" stopColor={c.main} />
              <stop offset="90%" stopColor={c.dark} />
              <stop offset="100%" stopColor={c.deep} />
            </radialGradient>
            <linearGradient id={`${c.id}-metal-needle`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="50%" stopColor="#f1f5f9" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
            <filter id={`${c.id}-sphere-glow`} x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="4.5" />
            </filter>
          </defs>

          {/* Translucent Colored Cast Shadow */}
          <ellipse cx="27" cy="46" rx="16" ry="6" fill={c.main} opacity="0.45" filter={`url(#${c.id}-sphere-glow)`} />
          <ellipse cx="25" cy="45" rx="6" ry="2.2" fill="#0f172a" opacity="0.3" />

          {/* Metal Needle Piercing Card */}
          <path d="M 22.5 28 L 24 44 L 25.5 28 Z" fill={`url(#${c.id}-metal-needle)`} />

          {/* 3D Glossy Sphere Ball */}
          <circle cx="24" cy="18" r="14" fill={`url(#${c.id}-sphere-head)`} />

          {/* Specular Gloss Highlight */}
          <ellipse cx="19.5" cy="13" rx="5" ry="3" transform="rotate(-30 19.5 13)" fill="#ffffff" opacity="0.85" />
          <circle cx="27" cy="22" r="1.5" fill="#ffffff" opacity="0.3" />
        </svg>
      </div>
    );
  }

  // 2. PAPER CLIP
  if (variant === 'clip') {
    return (
      <div className={`relative inline-block pointer-events-none ${className}`} style={{ width: '36px', height: '52px' }}>
        <svg width="36" height="52" viewBox="0 0 36 52" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full overflow-visible">
          <defs>
            <filter id="clip-shadow" x="-30%" y="-20%" width="160%" height="150%">
              <feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#0f172a" floodOpacity="0.25" />
            </filter>
            <linearGradient id={`clip-grad-${color}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={c.light} />
              <stop offset="50%" stopColor={c.main} />
              <stop offset="100%" stopColor={c.dark} />
            </linearGradient>
          </defs>
          <path
            d="M 12 18 V 38 C 12 43 24 43 24 38 V 10 C 24 4 6 4 6 12 V 42 C 6 49 30 49 30 40 V 16"
            stroke={`url(#clip-grad-${color})`}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#clip-shadow)"
          />
        </svg>
      </div>
    );
  }

  // 3. CHUNKY TRANSLUCENT THUMB TACK (Default - wider, chunky, realistic proportions)
  return (
    <div className={`relative inline-block pointer-events-none ${className}`} style={{ width: '48px', height: '48px' }}>
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible"
      >
        <defs>
          {/* Top disc cap radial gradient */}
          <radialGradient id={`${c.id}-cap`} cx="36%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="18%" stopColor={c.light} />
            <stop offset="65%" stopColor={c.main} />
            <stop offset="100%" stopColor={c.dark} />
          </radialGradient>

          {/* Waist linear gradient */}
          <linearGradient id={`${c.id}-waist`} x1="10%" y1="0%" x2="90%" y2="100%">
            <stop offset="0%" stopColor={c.light} />
            <stop offset="35%" stopColor={c.main} />
            <stop offset="80%" stopColor={c.dark} />
            <stop offset="100%" stopColor={c.deep} />
          </linearGradient>

          {/* Base skirt radial gradient */}
          <radialGradient id={`${c.id}-base`} cx="38%" cy="35%" r="65%">
            <stop offset="0%" stopColor={c.light} />
            <stop offset="55%" stopColor={c.main} />
            <stop offset="100%" stopColor={c.deep} />
          </radialGradient>

          {/* Colored translucent glow filter */}
          <filter id={`${c.id}-tack-glow`} x="-50%" y="-40%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4.5" />
          </filter>
        </defs>

        {/* 1. Large Colored Ambient Glow on Paper */}
        <ellipse
          cx="24"
          cy="42"
          rx="17"
          ry="6"
          fill={c.main}
          opacity="0.48"
          filter={`url(#${c.id}-tack-glow)`}
        />

        {/* 2. Direct Contact Dark Shadow */}
        <ellipse
          cx="24"
          cy="40.5"
          rx="8"
          ry="2.5"
          fill="#0f172a"
          opacity="0.28"
        />

        {/* 3. Flared Base Skirt */}
        <ellipse
          cx="24"
          cy="36"
          rx="13.5"
          ry="4.5"
          fill={`url(#${c.id}-base)`}
        />
        <path
          d="M 12 34 C 12 34 16.5 24 18 20 L 30 20 C 31.5 24 36 34 36 34 C 36 38 12 38 12 34 Z"
          fill={`url(#${c.id}-waist)`}
        />

        {/* 4. Collar Ring */}
        <ellipse
          cx="24"
          cy="20"
          rx="8"
          ry="2.6"
          fill={`url(#${c.id}-cap)`}
          stroke={c.light}
          strokeWidth="0.5"
        />

        {/* 5. Chunky Top Disc Cap */}
        <path
          d="M 10 13 C 10 7 38 7 38 13 C 38 19 10 19 10 13 Z"
          fill={`url(#${c.id}-waist)`}
        />
        <ellipse
          cx="24"
          cy="12"
          rx="14"
          ry="7"
          fill={`url(#${c.id}-cap)`}
        />

        {/* 6. Specular Gloss Highlights (Glass Reflection) */}
        <ellipse
          cx="19.5"
          cy="9.5"
          rx="6"
          ry="2.5"
          transform="rotate(-15 19.5 9.5)"
          fill="#ffffff"
          opacity="0.8"
        />
        <ellipse
          cx="20"
          cy="34"
          rx="5"
          ry="1.5"
          fill="#ffffff"
          opacity="0.4"
        />
        <circle
          cx="29"
          cy="14"
          r="1.2"
          fill="#ffffff"
          opacity="0.4"
        />
      </svg>
    </div>
  );
};

export default PushPin;
