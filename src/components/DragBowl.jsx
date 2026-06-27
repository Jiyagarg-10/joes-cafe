import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const INGREDIENTS = [
  { id: 'avocado',    emoji: '🥑', label: 'Avocado' },
  { id: 'tomato',     emoji: '🍅', label: 'Tomato' },
  { id: 'cucumber',   emoji: '🥒', label: 'Cucumber' },
  { id: 'corn',       emoji: '🌽', label: 'Corn' },
  { id: 'blueberry',  emoji: '🫐', label: 'Blueberries' },
  { id: 'lemon',      emoji: '🍋', label: 'Lemon' },
  { id: 'herb',       emoji: '🌿', label: 'Herbs' },
  { id: 'olive',      emoji: '🫒', label: 'Olives' },
];

const SIZE    = 400;
const ING_R   = 152;   // ingredient ring radius
const RIM_W   = 218;   // rim ellipse width
const RIM_H   = 134;   // rim ellipse height (angled-view proportion)
const INNER_W = 182;   // green surface width
const INNER_H = 102;   // green surface height
const BODY_H  = 118;   // tall body — the visible curved sides of the bowl
const BCX     = SIZE / 2;
const BCY     = SIZE / 2 - 22; // shift bowl up to make room for the bigger body

export default function DragBowl() {
  const [bowlContents, setBowlContents]       = useState([]);
  const [usedIngredients, setUsedIngredients] = useState(new Set());
  const [shaking, setShaking]                 = useState(false);
  const [lastAdded, setLastAdded]             = useState(null);
  const bowlRef = useRef(null);

  const handleDragEnd = useCallback((ingredient, _e, info) => {
    if (usedIngredients.has(ingredient.id) || !bowlRef.current) return;

    const rect = bowlRef.current.getBoundingClientRect();
    const cx   = rect.left + rect.width  / 2;
    const cy   = rect.top  + rect.height / 2;
    const dx   = info.point.x - cx;
    const dy   = info.point.y - cy;

    // Ellipse hit test — matches the angled rim shape
    const rx  = (rect.width  / 2) * 0.88;
    const ry  = (rect.height / 2) * 0.88;
    const hit = (dx / rx) ** 2 + (dy / ry) ** 2 <= 1;

    if (hit) {
      const angle  = Math.random() * Math.PI * 2;
      const spread = Math.random() * 0.65;
      const entry  = {
        ...ingredient,
        uid:  `${ingredient.id}-${Date.now()}`,
        bx:   Math.cos(angle) * (INNER_W / 2 - 16) * spread,
        by:   Math.sin(angle) * (INNER_H / 2 - 10) * spread,
        rot:  Math.random() * 50 - 25,
        size: 26 + Math.random() * 12,
      };
      setUsedIngredients(prev => new Set([...prev, ingredient.id]));
      setBowlContents(prev => [...prev, entry]);
      setLastAdded(ingredient.id);
      setTimeout(() => setLastAdded(null), 900);
    }
  }, [usedIngredients]);

  const toss = () => {
    setShaking(true);
    setTimeout(() => setShaking(false), 600);
    setBowlContents(prev => prev.map(item => {
      const angle  = Math.random() * Math.PI * 2;
      const spread = Math.random() * 0.7;
      return {
        ...item,
        bx:  Math.cos(angle) * (INNER_W / 2 - 16) * spread,
        by:  Math.sin(angle) * (INNER_H / 2 - 10) * spread,
        rot: Math.random() * 60 - 30,
      };
    }));
  };

  const reset = () => {
    setBowlContents([]);
    setUsedIngredients(new Set());
    setLastAdded(null);
  };

  const allIn     = bowlContents.length === INGREDIENTS.length;
  const shakeLeft = BCX - RIM_W / 2;
  const shakeTop  = BCY - RIM_H / 2;

  return (
    <div style={{ position: 'relative', width: SIZE, height: SIZE, flexShrink: 0 }}>

      {/* Instruction / done banner */}
      <AnimatePresence mode="wait">
        {allIn ? (
          <motion.div key="done"
            initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            style={{ position: 'absolute', top: -40, left: '50%', transform: 'translateX(-50%)',
              whiteSpace: 'nowrap', background: '#F0FDF4', border: '1px solid #BBF7D0',
              borderRadius: 20, padding: '7px 16px', display: 'flex', alignItems: 'center', gap: 8 }}
          >
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 13, color: '#16A34A' }}>🎉 Perfect bowl!</span>
            <button onClick={reset}
              style={{ background: '#E2F0D9', border: 'none', borderRadius: 12, padding: '3px 10px',
                fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 600, color: '#15803D', cursor: 'pointer' }}>
              Reset
            </button>
          </motion.div>
        ) : (
          <motion.div key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: 'absolute', top: -36, left: '50%', transform: 'translateX(-50%)',
              whiteSpace: 'nowrap', fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#A8A29E' }}
          >
            👆 Drag ingredients into the bowl
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floor shadow */}
      <div style={{
        position: 'absolute',
        left: BCX - RIM_W * 0.55,
        top: BCY + RIM_H / 2 + BODY_H - 6,
        width: RIM_W * 1.1, height: 18,
        borderRadius: '50%',
        background: 'rgba(0,0,0,0.09)',
        filter: 'blur(10px)',
        zIndex: 0,
      }} />

      {/* ── BOWL ── */}
      <motion.div
        animate={shaking ? { rotate: [0, -6, 6, -5, 5, -2, 2, 0] } : {}}
        transition={{ duration: 0.55 }}
        style={{ position: 'absolute', left: shakeLeft, top: shakeTop, width: RIM_W, zIndex: 2 }}
      >
        {/* Bowl body — visible curved ceramic sides */}
        <div style={{
          position: 'absolute',
          top: RIM_H / 2,
          left: RIM_W * 0.05,
          width: RIM_W * 0.9,
          height: BODY_H,
          borderRadius: '0 0 48% 48% / 0 0 80% 80%',
          background: 'linear-gradient(180deg, #E2D8C6 0%, #CBBFA8 30%, #B8A88E 65%, #C8BA9E 88%, #D4C8AE 100%)',
          boxShadow: '0 22px 44px rgba(0,0,0,0.16), inset 4px 0 12px rgba(255,255,255,0.18), inset -4px 0 10px rgba(0,0,0,0.08)',
          zIndex: 1,
        }} />
        {/* Small foot ring at base */}
        <div style={{
          position: 'absolute',
          top: RIM_H / 2 + BODY_H - 8,
          left: RIM_W * 0.3,
          width: RIM_W * 0.4,
          height: 12,
          borderRadius: '0 0 50% 50%',
          background: 'linear-gradient(180deg, #C2B49A 0%, #A89878 100%)',
          zIndex: 1,
        }} />

        {/* Outer rim ellipse */}
        <div
          ref={bowlRef}
          style={{
            position: 'absolute',
            top: 0, left: 0,
            width: RIM_W, height: RIM_H,
            borderRadius: '50%',
            background: 'linear-gradient(155deg, #FFFFFF 0%, #F4EDE3 45%, #EAE0D2 100%)',
            boxShadow: '0 4px 18px rgba(0,0,0,0.13), inset 0 -3px 8px rgba(0,0,0,0.07)',
            zIndex: 3,
          }}
        >
          {/* Inner green surface */}
          <div style={{
            position: 'absolute',
            top: (RIM_H - INNER_H) / 2,
            left: (RIM_W - INNER_W) / 2,
            width: INNER_W, height: INNER_H,
            borderRadius: '50%',
            background: 'radial-gradient(ellipse at 38% 36%, #B5D9AF 0%, #6BAA64 50%, #4A8944 100%)',
            boxShadow: 'inset 0 3px 16px rgba(0,0,0,0.24)',
            overflow: 'hidden',
          }}>
            {/* Texture ring */}
            <div style={{ position: 'absolute', inset: 8, borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.15)', pointerEvents: 'none' }} />

            {/* Empty state hint */}
            <AnimatePresence>
              {bowlContents.length === 0 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} exit={{ opacity: 0 }}
                  style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center',
                    justifyContent: 'center', fontSize: 11, color: '#fff',
                    fontFamily: "'Inter', sans-serif", pointerEvents: 'none' }}>
                  drop here
                </motion.div>
              )}
            </AnimatePresence>

            {/* Dropped ingredients */}
            <AnimatePresence>
              {bowlContents.map(item => (
                <motion.div
                  key={item.uid}
                  initial={{ scale: 0, rotate: item.rot - 30, opacity: 0 }}
                  animate={{ scale: 1, rotate: item.rot, opacity: 1, x: item.bx, y: item.by }}
                  transition={{ type: 'spring', stiffness: 280, damping: 18 }}
                  style={{
                    position: 'absolute', top: '50%', left: '50%',
                    marginLeft: -item.size / 2, marginTop: -item.size / 2,
                    fontSize: item.size, lineHeight: 1,
                    userSelect: 'none', pointerEvents: 'none',
                  }}
                >
                  {item.emoji}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Rim highlight */}
          <div style={{ position: 'absolute', inset: 0, borderRadius: '50%',
            border: '2px solid rgba(255,255,255,0.6)', pointerEvents: 'none' }} />
        </div>
      </motion.div>

      {/* ── DRAGGABLE INGREDIENTS ── */}
      {INGREDIENTS.map((ingredient, i) => {
        const angle  = (i / INGREDIENTS.length) * Math.PI * 2 - Math.PI / 2;
        const x      = BCX + Math.cos(angle) * ING_R - 30;
        const y      = BCY + Math.sin(angle) * ING_R - 34;
        const isUsed = usedIngredients.has(ingredient.id);

        return (
          <motion.div
            key={ingredient.id}
            drag={!isUsed}
            dragSnapToOrigin
            dragTransition={{ bounceStiffness: 320, bounceDamping: 22 }}
            onDragEnd={(e, info) => handleDragEnd(ingredient, e, info)}
            animate={{ opacity: isUsed ? 0.22 : 1, scale: isUsed ? 0.75 : 1 }}
            whileHover={!isUsed ? { scale: 1.22, y: -3 } : {}}
            whileDrag={{ scale: 1.38, zIndex: 50 }}
            style={{
              position: 'absolute', top: y, left: x,
              width: 60, height: 60,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              cursor: isUsed ? 'default' : 'grab',
              userSelect: 'none', touchAction: 'none',
              zIndex: isUsed ? 1 : 10,
            }}
          >
            <AnimatePresence>
              {lastAdded === ingredient.id && (
                <motion.div
                  initial={{ scale: 1, opacity: 0.8 }} animate={{ scale: 2.4, opacity: 0 }}
                  exit={{ opacity: 0 }} transition={{ duration: 0.7 }}
                  style={{ position: 'absolute', inset: 0, borderRadius: '50%',
                    background: 'rgba(101,163,13,0.25)', pointerEvents: 'none' }}
                />
              )}
            </AnimatePresence>
            <div style={{ fontSize: 34, lineHeight: 1 }}>{ingredient.emoji}</div>
            <div style={{ fontSize: 9, color: '#78716C', fontFamily: "'Inter', sans-serif",
              marginTop: 3, textAlign: 'center', lineHeight: 1.2, fontWeight: 500 }}>
              {ingredient.label}
            </div>
          </motion.div>
        );
      })}

      {/* Toss button */}
      <AnimatePresence>
        {bowlContents.length > 1 && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
            onClick={toss}
            whileHover={{ scale: 1.08, backgroundColor: '#FFF7ED' }} whileTap={{ scale: 0.92 }}
            style={{
              position: 'absolute', bottom: 14, left: '50%', transform: 'translateX(-50%)',
              background: '#fff', border: '1.5px solid #E7E5E4', borderRadius: 22,
              padding: '7px 18px', fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 13, fontWeight: 700, color: '#44403C',
              cursor: 'pointer', boxShadow: '0 2px 10px rgba(0,0,0,0.07)',
              zIndex: 20, display: 'flex', alignItems: 'center', gap: 6,
            }}
          >
            🥄 Toss the salad
          </motion.button>
        )}
      </AnimatePresence>

      {/* Progress counter */}
      <div style={{
        position: 'absolute', bottom: 18, right: 18,
        fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 12, fontWeight: 700,
        color: allIn ? '#16A34A' : '#A8A29E',
      }}>
        {bowlContents.length}/{INGREDIENTS.length}
      </div>
    </div>
  );
}
