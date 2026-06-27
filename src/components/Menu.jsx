import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { menuItems, categories } from '../data/menu';
import MenuItem from './MenuItem';

const catEmojis = { 'Salad Bowls': '🥗', 'Toasts': '🍞', 'Coffee': '☕', 'Matcha': '🍵' };

export default function Menu() {
  const [active, setActive] = useState('Salad Bowls');
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const filtered = menuItems.filter(i => i.category === active);

  return (
    <section id="menu" ref={ref} style={{ padding: '100px 24px', background: '#FAFAF8' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}
          style={{ marginBottom: 48 }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#FFF7ED', border: '1px solid #FED7AA', borderRadius: 20, padding: '6px 14px', marginBottom: 16 }}>
            <span style={{ fontSize: 14 }}>🍽️</span>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 500, color: '#C2410C' }}>What we make</span>
          </div>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800, letterSpacing: '-0.03em', color: '#1C1917', marginBottom: 12, lineHeight: 1.1 }}>
            The Menu
          </h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: '#78716C', maxWidth: 420 }}>
            Everything made fresh. Click any item to add it to your order.
          </p>
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.15 }}
          style={{ display: 'flex', gap: 8, marginBottom: 40, flexWrap: 'wrap' }}
          role="tablist" aria-label="Menu categories"
        >
          {categories.map(cat => (
            <motion.button
              key={cat}
              onClick={() => setActive(cat)}
              role="tab"
              aria-selected={active === cat}
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
              style={{ padding: '10px 18px', borderRadius: 24, border: 'none', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 14, display: 'flex', alignItems: 'center', gap: 6, transition: 'background 0.2s, color 0.2s', background: active === cat ? '#F97316' : '#fff', color: active === cat ? '#fff' : '#44403C', boxShadow: active === cat ? '0 4px 16px rgba(249,115,22,0.25)' : '0 1px 4px rgba(0,0,0,0.06)' }}
            >
              <span>{catEmojis[cat]}</span> {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Items grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}
            role="tabpanel"
          >
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <MenuItem item={item} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
