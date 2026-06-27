import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const cards = [
  { emoji: '🌅', title: 'Made every morning', desc: 'Every bowl, toast and drink is prepped fresh before 7am. No reheats, no shortcuts.' },
  { emoji: '🌿', title: 'Plants first', desc: 'Our menu is built around seasonal, plant-forward ingredients. Good for you, good for the planet.' },
  { emoji: '☕', title: 'Seriously good coffee', desc: 'Single-origin beans, dialled-in espresso, and oat milk that actually froths properly.' },
  { emoji: '🤝', title: 'Community rooted', desc: "We're a neighbourhood cafe. We know your order, your name, and probably your dog's name too." },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" ref={ref} style={{ padding: '100px 24px', background: '#fff' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 64 }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: 20, padding: '6px 14px', marginBottom: 20 }}>
            <span style={{ fontSize: 14 }}>✨</span>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 500, color: '#15803D' }}>About the cafe</span>
          </div>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 'clamp(30px, 4vw, 48px)', fontWeight: 800, letterSpacing: '-0.03em', color: '#1C1917', marginBottom: 16, lineHeight: 1.1 }}>
            We opened Joe's because<br />
            <span style={{ color: '#5B8C3E' }}>lunch should be the best part of your day.</span>
          </h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 17, lineHeight: 1.75, color: '#78716C', maxWidth: 560, margin: '0 auto' }}>
            No gimmicks, no menus that change every week. Just a tight, considered list of things we genuinely think are delicious — made properly, priced fairly, served with a smile.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
              whileHover={{ y: -4, boxShadow: '0 16px 40px rgba(0,0,0,0.08)' }}
              style={{ background: '#FAFAF8', borderRadius: 20, padding: '28px 24px', border: '1px solid #F0EDE8', cursor: 'default', transition: 'box-shadow 0.2s' }}
            >
              <div style={{ fontSize: 36, marginBottom: 14 }}>{card.emoji}</div>
              <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 17, color: '#1C1917', marginBottom: 8 }}>{card.title}</h3>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, lineHeight: 1.65, color: '#78716C' }}>{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
