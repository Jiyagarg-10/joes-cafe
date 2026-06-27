import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

// ── Category illustrations ────────────────────────────────────────────────────

function SaladIllustration({ colors, emoji }) {
  const center = emoji || '🥑';
  const ring = ['🥬', '🍅', '🫒', '🥕', '🥒', '🌽'];
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', position: 'relative' }}>
      <motion.div animate={{ y: [0, -7, 0], rotate: [0, 14, 0] }} transition={{ duration: 3, repeat: Infinity }}
        style={{ position: 'absolute', top: 10, right: 16, fontSize: 20, opacity: 0.65 }}>🌿</motion.div>
      <motion.div animate={{ y: [-4, 0, -4], rotate: [0, -10, 0] }} transition={{ duration: 2.8, repeat: Infinity, delay: 1.2 }}
        style={{ position: 'absolute', bottom: 12, left: 14, fontSize: 16, opacity: 0.55 }}>🍋</motion.div>

      <div style={{ position: 'relative', width: 134, height: 128 }}>
        {/* Foot ring */}
        <div style={{ position: 'absolute', top: 112, left: 43, width: 48, height: 10, borderRadius: '0 0 50% 50%', background: '#ACA08A' }} />
        {/* Body */}
        <div style={{
          position: 'absolute', top: 55, left: 8, width: 118, height: 65,
          borderRadius: '0 0 50% 50%',
          background: 'linear-gradient(180deg, #E4DAC8 0%, #C4B49C 55%, #D0C4AA 100%)',
          boxShadow: '0 16px 32px rgba(0,0,0,0.13), inset 3px 0 8px rgba(255,255,255,0.2)',
        }} />
        {/* Rim */}
        <div style={{
          position: 'absolute', top: 0, left: 0, width: 134, height: 82, borderRadius: '50%',
          background: 'linear-gradient(155deg, #fff 0%, #F4EDE3 45%, #EAE0D0 100%)',
          boxShadow: '0 4px 14px rgba(0,0,0,0.1)',
        }}>
          {/* Inner green */}
          <div style={{
            position: 'absolute', top: 11, left: 11, right: 11, bottom: 11, borderRadius: '50%',
            background: 'radial-gradient(ellipse at 38% 36%, #B5D9AF 0%, #6BAA64 50%, #4A8944 100%)',
            boxShadow: 'inset 0 3px 12px rgba(0,0,0,0.22)', overflow: 'hidden',
          }}>
            {/* Centre item */}
            <motion.div
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              style={{ position: 'absolute', top: '50%', left: '50%', marginLeft: -11, marginTop: -11, fontSize: 20, lineHeight: 1, userSelect: 'none' }}
            >{center}</motion.div>
            {/* Outer ring — 6 items spread wide */}
            {ring.map((e, i) => {
              const a = (i / ring.length) * Math.PI * 2;
              return (
                <motion.div key={i}
                  animate={{ y: [0, -2, 0] }}
                  transition={{ duration: 2 + i * 0.3, repeat: Infinity, delay: i * 0.25 }}
                  style={{
                    position: 'absolute', top: '50%', left: '50%',
                    marginLeft: Math.cos(a) * 28 - 8,
                    marginTop: Math.sin(a) * 14 - 8,
                    fontSize: 14, lineHeight: 1, userSelect: 'none',
                  }}
                >{e}</motion.div>
              );
            })}
          </div>
          <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.6)', pointerEvents: 'none' }} />
        </div>
        {/* Orange dressing dots */}
        {[{ x: 52, y: 30 }, { x: 82, y: 42 }, { x: 44, y: 52 }, { x: 74, y: 26 }, { x: 62, y: 56 }].map((d, i) => (
          <motion.div key={i}
            animate={{ scale: [1, 1.35, 1], opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.4 }}
            style={{
              position: 'absolute', left: d.x, top: d.y,
              width: 5, height: 5, borderRadius: '50%',
              background: '#F97316', boxShadow: '0 1px 4px rgba(249,115,22,0.45)',
            }}
          />
        ))}
      </div>
    </div>
  );
}

function ToastIllustration({ colors, emoji }) {
  const toppingColor = colors?.[0] ? `${colors[0]}DD` : '#8BC34ADD';
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
      <div style={{ position: 'relative', width: 108, height: 118 }}>
        {/* Plate */}
        <div style={{
          position: 'absolute', bottom: 0, left: -8, right: -8, height: 24, borderRadius: '50%',
          background: 'linear-gradient(180deg, #EDEDE0, #D8D8C8)',
          boxShadow: '0 6px 18px rgba(0,0,0,0.1)',
        }} />
        <div style={{
          position: 'absolute', bottom: 4, left: 2, right: 2, height: 14, borderRadius: '50%',
          background: 'linear-gradient(180deg, #F4F4EC, #E8E8DC)',
        }} />
        {/* Toast */}
        <div style={{
          position: 'absolute', bottom: 14, left: 8, right: 8, top: 0,
          borderRadius: '18px 18px 5px 5px',
          background: 'linear-gradient(180deg, #D4994E 0%, #A86C28 75%, #7A4E18 100%)',
          boxShadow: 'inset 0 2px 6px rgba(255,200,100,0.3), 0 4px 14px rgba(0,0,0,0.15)',
        }}>
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: 10,
            borderRadius: '18px 18px 0 0', background: 'rgba(120,70,18,0.5)',
          }} />
          <motion.div
            animate={{ scaleY: [1, 1.03, 1] }} transition={{ duration: 2.5, repeat: Infinity }}
            style={{
              position: 'absolute', top: 8, left: 8, right: 8, height: '46%',
              borderRadius: '10px 10px 3px 3px', background: toppingColor,
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.3)', transformOrigin: 'bottom',
            }}
          />
          <motion.div
            animate={{ y: [0, -2, 0] }} transition={{ duration: 3, repeat: Infinity }}
            style={{
              position: 'absolute', inset: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 34, marginTop: -2,
            }}
          >{emoji}</motion.div>
        </div>
        {/* Steam */}
        {[20, 38, 56].map((x, i) => (
          <motion.div key={i}
            animate={{ y: [0, -28], opacity: [0, 0.6, 0], x: [0, i % 2 === 0 ? 4 : -4] }}
            transition={{ duration: 1.7, repeat: Infinity, delay: i * 0.5, ease: 'easeOut' }}
            style={{
              position: 'absolute', top: -2, left: x,
              width: 3, height: 20, borderRadius: 4,
              background: 'rgba(200,175,145,0.7)', filter: 'blur(1.5px)',
            }}
          />
        ))}
      </div>
    </div>
  );
}

function CoffeeIllustration() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
      <div style={{ position: 'relative', width: 118, height: 118 }}>
        {/* Saucer */}
        <div style={{
          position: 'absolute', inset: 0, borderRadius: '50%',
          background: 'linear-gradient(135deg, #D4B890 0%, #A88055 100%)',
          boxShadow: '0 8px 24px rgba(0,0,0,0.22)',
        }} />
        {/* Cup rim */}
        <div style={{
          position: 'absolute', inset: 9, borderRadius: '50%',
          background: 'linear-gradient(135deg, #EAD0A8 0%, #B88C60 100%)',
          boxShadow: '0 3px 8px rgba(0,0,0,0.18)',
        }} />
        {/* Coffee surface */}
        <div style={{
          position: 'absolute', inset: 18, borderRadius: '50%',
          background: 'radial-gradient(circle at 42% 40%, #6B3D22 0%, #2E1408 100%)',
          boxShadow: 'inset 0 3px 14px rgba(0,0,0,0.5)', overflow: 'hidden',
        }}>
          <motion.div
            animate={{ rotate: [0, 360] }} transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
            style={{ position: 'absolute', inset: 0 }}
          >
            <svg width="100%" height="100%" viewBox="0 0 60 60">
              <ellipse cx="30" cy="30" rx="20" ry="20" fill="none" stroke="rgba(220,175,120,0.35)" strokeWidth="1.5" />
              <path d="M30 12 C25 18 18 24 30 28 C42 24 35 18 30 12 Z" fill="rgba(220,175,120,0.45)" />
              <path d="M30 12 C30 22 30 22 30 28" stroke="rgba(220,175,120,0.3)" strokeWidth="1" fill="none" />
            </svg>
          </motion.div>
          <motion.div
            animate={{ x: ['-130%', '130%'] }} transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 1.8 }}
            style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(105deg, transparent 30%, rgba(255,210,150,0.18) 50%, transparent 70%)',
            }}
          />
        </div>
        {/* Steam */}
        {[46, 56, 66].map((x, i) => (
          <motion.div key={i}
            animate={{ y: [0, -26], opacity: [0, 0.55, 0], x: [0, i % 2 === 0 ? 4 : -4] }}
            transition={{ duration: 1.9, repeat: Infinity, delay: i * 0.55, ease: 'easeOut' }}
            style={{
              position: 'absolute', top: 6, left: x,
              width: 3, height: 18, borderRadius: 4,
              background: 'rgba(210,185,150,0.65)', filter: 'blur(1px)',
            }}
          />
        ))}
      </div>
    </div>
  );
}

function MatchaIllustration({ emoji }) {
  const isIced = emoji === '🥥' || emoji === '🍦';
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', position: 'relative' }}>
      <motion.div animate={{ y: [0, -8, 0], rotate: [0, 16, 0], opacity: [0.55, 0.8, 0.55] }}
        transition={{ duration: 3.2, repeat: Infinity }}
        style={{ position: 'absolute', top: 12, right: 18, fontSize: 20 }}>🍃</motion.div>
      <motion.div animate={{ y: [-4, 0, -4], rotate: [0, -12, 0], opacity: [0.45, 0.7, 0.45] }}
        transition={{ duration: 2.8, repeat: Infinity, delay: 1 }}
        style={{ position: 'absolute', bottom: 14, left: 16, fontSize: 16 }}>🌿</motion.div>

      <div style={{ position: 'relative', width: 62, height: 112 }}>
        {/* Glass */}
        <div style={{
          position: 'absolute', inset: 0, borderRadius: '6px 6px 20px 20px',
          border: '2.5px solid rgba(255,255,255,0.55)',
          background: 'rgba(255,255,255,0.18)',
          backdropFilter: 'blur(3px)', overflow: 'hidden',
          boxShadow: '0 8px 28px rgba(0,0,0,0.14), inset 3px 0 8px rgba(255,255,255,0.3)',
        }}>
          {/* Foam */}
          <div style={{
            position: 'absolute', top: 8, left: 4, right: 4, height: 16, borderRadius: 4,
            background: 'linear-gradient(180deg, rgba(255,255,255,0.94), rgba(255,255,255,0.55))',
          }}>
            <svg width="100%" height="100%" viewBox="0 0 54 16" style={{ position: 'absolute', inset: 0 }}>
              <motion.path
                d="M0 8 Q7 3 14 8 Q21 13 28 8 Q35 3 42 8 Q49 13 56 8"
                fill="none" stroke="rgba(130,185,100,0.45)" strokeWidth="1.2"
                animate={{ x: [-56, 0] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
              />
            </svg>
          </div>
          {/* Liquid */}
          <div style={{
            position: 'absolute', top: 20, left: 4, right: 4, bottom: 4,
            borderRadius: '2px 2px 18px 18px',
            background: 'linear-gradient(180deg, #82C34A 0%, #4E8A1A 50%, #376010 100%)',
          }}>
            {isIced
              ? [{ x: 4, y: 10 }, { x: 24, y: 6 }, { x: 12, y: 32 }].map((c, i) => (
                <motion.div key={i}
                  animate={{ y: [0, -4, 0], opacity: [0.6, 0.9, 0.6] }}
                  transition={{ duration: 2.2 + i * 0.4, repeat: Infinity, delay: i * 0.5 }}
                  style={{
                    position: 'absolute', top: c.y, left: c.x,
                    width: 14, height: 14, borderRadius: 3,
                    background: 'rgba(255,255,255,0.32)', border: '1px solid rgba(255,255,255,0.55)',
                  }}
                />
              ))
              : [4, 18, 30].map((x, i) => (
                <motion.div key={i}
                  animate={{ y: [50, -6], opacity: [0, 0.7, 0] }}
                  transition={{ duration: 2 + i * 0.6, repeat: Infinity, delay: i * 0.7 }}
                  style={{ position: 'absolute', left: x, width: 5, height: 5, borderRadius: '50%', background: 'rgba(255,255,255,0.35)' }}
                />
              ))
            }
          </div>
          {/* Glass highlight */}
          <div style={{
            position: 'absolute', top: 6, left: 5, bottom: 6, width: 4, borderRadius: 3,
            background: 'rgba(255,255,255,0.35)',
          }} />
        </div>
        {/* Straw */}
        <div style={{
          position: 'absolute', top: -18, right: 8, width: 6, height: 84, borderRadius: 4,
          background: 'linear-gradient(180deg, #F97316 0%, #C2500A 100%)',
          transform: 'rotate(7deg)', boxShadow: '1px 0 4px rgba(0,0,0,0.12)',
        }} />
        {/* Condensation */}
        {isIced && [48, 68, 82].map((y, i) => (
          <motion.div key={i}
            animate={{ y: [y, y + 10], opacity: [0.6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.6 }}
            style={{
              position: 'absolute', left: -4, top: y,
              width: 3, height: 7, borderRadius: 2, background: 'rgba(90,160,90,0.45)',
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ── Outer card (3D tilt + shine) ─────────────────────────────────────────────

export default function DishPreview({ category, colors, emoji }) {
  const ref = useRef(null);
  const [hovered, setHovered]   = useState(false);
  const [shinePos, setShinePos] = useState({ x: -100, y: 0 });

  const mouseX  = useMotionValue(0);
  const mouseY  = useMotionValue(0);
  const cfg     = { damping: 28, stiffness: 180 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), cfg);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), cfg);

  const handleMouseMove = e => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width  - 0.5);
    mouseY.set((e.clientY - rect.top)  / rect.height - 0.5);
    setShinePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseLeave = () => { mouseX.set(0); mouseY.set(0); setHovered(false); };

  const bg = colors
    ? `linear-gradient(145deg, ${colors[0]}44 0%, ${colors[1] || colors[0]}2A 100%)`
    : '#F5F3F0';

  const Inner =
    category === 'Toasts' ? <ToastIllustration  colors={colors} emoji={emoji} /> :
    category === 'Coffee' ? <CoffeeIllustration /> :
    category === 'Matcha' ? <MatchaIllustration emoji={emoji} /> :
                            <SaladIllustration  colors={colors} emoji={emoji} />;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        width: '100%', height: 160, borderRadius: 14, overflow: 'hidden',
        position: 'relative', background: bg,
        rotateX, rotateY,
        transformStyle: 'preserve-3d',
        transformPerspective: 800,
        cursor: 'pointer',
      }}
    >
      {Inner}

      {/* Cursor spotlight */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0 }} transition={{ duration: 0.2 }}
        style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: `radial-gradient(circle 80px at ${shinePos.x}px ${shinePos.y}px, rgba(255,255,255,0.22), transparent 70%)`,
        }}
      />
      {/* Entry sweep shine */}
      <motion.div
        initial={{ x: '-100%', opacity: 0 }}
        animate={hovered ? { x: '200%', opacity: [0, 0.38, 0] } : { x: '-100%', opacity: 0 }}
        transition={{ duration: 0.52, ease: 'easeOut' }}
        style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.42) 50%, transparent 70%)',
          width: '60%',
        }}
      />
      {/* Bottom vignette */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: 40,
        background: 'linear-gradient(to top, rgba(0,0,0,0.08), transparent)',
        pointerEvents: 'none',
      }} />
    </motion.div>
  );
}
