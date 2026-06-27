import { motion } from 'framer-motion';
import DragBowl from './DragBowl';

const floatVariants = {
  animate: {
    y: [0, -12, 0],
    rotate: [0, 3, -3, 0],
    transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
  },
};

const ingredientData = [
  { emoji: '🥑', x: '8%', y: '18%', delay: 0, size: 42 },
  { emoji: '🍋', x: '78%', y: '10%', delay: 0.4, size: 36 },
  { emoji: '🥬', x: '85%', y: '55%', delay: 0.8, size: 40 },
  { emoji: '🍅', x: '5%', y: '65%', delay: 0.6, size: 34 },
  { emoji: '🌿', x: '50%', y: '5%', delay: 0.2, size: 30 },
  { emoji: '🫐', x: '70%', y: '78%', delay: 1.0, size: 32 },
];

export default function Hero() {
  const scrollToMenu = () => document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', background: 'linear-gradient(160deg, #FAFAF8 0%, #FFF7ED 50%, #F0FDF4 100%)', position: 'relative', overflow: 'hidden', paddingTop: 64 }}>

      {/* Floating ingredients background */}
      {ingredientData.map((ing, i) => (
        <motion.div
          key={i}
          style={{ position: 'absolute', left: ing.x, top: ing.y, fontSize: ing.size, userSelect: 'none', pointerEvents: 'none' }}
          animate={{ y: [0, -14, 0], rotate: [0, 8, -8, 0] }}
          transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: ing.delay }}
        >
          {ing.emoji}
        </motion.div>
      ))}

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '60px 24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center', width: '100%' }} className="hero-grid">
        {/* Text side */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#FFF7ED', border: '1px solid #FED7AA', borderRadius: 20, padding: '6px 14px', marginBottom: 24 }}
          >
            <span style={{ fontSize: 14 }}>🌱</span>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 500, color: '#C2410C' }}>Fresh. Daily. Always.</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 'clamp(40px, 6vw, 72px)', fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.03em', color: '#1C1917', marginBottom: 20 }}
          >
            Good food,<br />
            <span style={{ color: '#F97316' }}>great vibes.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.22 }}
            style={{ fontFamily: "'Inter', sans-serif", fontSize: 18, lineHeight: 1.7, color: '#78716C', marginBottom: 36, maxWidth: 420 }}
          >
            Salad bowls, toasts & drinks made fresh every morning. No fuss, just flavour — eat in, take away, repeat.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.34 }}
            style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}
          >
            <motion.button
              onClick={scrollToMenu}
              whileHover={{ scale: 1.05, backgroundColor: '#EA6C0A' }} whileTap={{ scale: 0.95 }}
              style={{ background: '#F97316', color: '#fff', border: 'none', borderRadius: 28, padding: '16px 32px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 16, cursor: 'pointer', boxShadow: '0 8px 24px rgba(249,115,22,0.3)' }}
            >
              Browse the Menu →
            </motion.button>
            <motion.button
              onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
              whileHover={{ scale: 1.03, backgroundColor: '#FFF7ED' }} whileTap={{ scale: 0.97 }}
              style={{ background: 'transparent', color: '#44403C', border: '1.5px solid #E7E5E4', borderRadius: 28, padding: '16px 24px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: 16, cursor: 'pointer' }}
            >
              Our Story
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
            style={{ display: 'flex', gap: 24, marginTop: 40, flexWrap: 'wrap' }}
          >
            {[['⭐', '4.9', 'Rating'], ['🥗', '12+', 'Menu Items'], ['🕐', 'Daily', '7am – 8pm']].map(([icon, val, lbl]) => (
              <div key={lbl} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 22, color: '#1C1917' }}>{icon} {val}</div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: '#A8A29E', marginTop: 2 }}>{lbl}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Interactive Drag Bowl */}
        <motion.div
          initial={{ opacity: 0, x: 40, scale: 0.9 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', paddingTop: 40 }}
          className="hero-visual"
        >
          <DragBowl />
        </motion.div>
      </div>

      {/* Scroll nudge */}
      <motion.div
        animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}
        style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, cursor: 'pointer' }}
        onClick={scrollToMenu}
      >
        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: '#A8A29E', letterSpacing: '0.05em' }}>SCROLL TO MENU</span>
        <span style={{ fontSize: 20 }}>↓</span>
      </motion.div>
    </section>
  );
}
