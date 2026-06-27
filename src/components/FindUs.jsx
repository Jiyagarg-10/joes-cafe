import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const hours = [
  ['Monday – Friday', '7:00am – 8:00pm'],
  ['Saturday', '8:00am – 7:00pm'],
  ['Sunday', '9:00am – 5:00pm'],
];

export default function FindUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="find-us" ref={ref} style={{ padding: '100px 24px', background: '#fff' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}
          style={{ marginBottom: 48 }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#FFF7ED', border: '1px solid #FED7AA', borderRadius: 20, padding: '6px 14px', marginBottom: 16 }}>
            <span>📍</span>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 500, color: '#C2410C' }}>Come say hi</span>
          </div>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800, letterSpacing: '-0.03em', color: '#1C1917', lineHeight: 1.1 }}>Find Us</h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, alignItems: 'start' }} className="findus-grid">
          {/* Info */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.15 }}>
            <div style={{ background: '#FAFAF8', borderRadius: 20, padding: '28px 24px', border: '1px solid #F0EDE8', marginBottom: 20 }}>
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 13, color: '#A8A29E', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 12 }}>Address</div>
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 18, color: '#1C1917', marginBottom: 4 }}>42 Garden Street</div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: '#78716C' }}>London E1 2AB</div>
            </div>

            <div style={{ background: '#FAFAF8', borderRadius: 20, padding: '28px 24px', border: '1px solid #F0EDE8', marginBottom: 20 }}>
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 13, color: '#A8A29E', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 14 }}>Opening Hours</div>
              {hours.map(([day, time]) => (
                <div key={day} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, alignItems: 'center' }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#44403C' }}>{day}</span>
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: 14, color: '#1C1917' }}>{time}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              {[['📞', '020 7946 0123'], ['✉️', 'hello@joescafe.co']].map(([icon, val]) => (
                <div key={val} style={{ flex: 1, background: '#FAFAF8', borderRadius: 16, padding: '14px 16px', border: '1px solid #F0EDE8', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 18 }}>{icon}</span>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#44403C', fontWeight: 500 }}>{val}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Map placeholder */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.25 }}>
            <div style={{ borderRadius: 20, overflow: 'hidden', height: 380, background: 'linear-gradient(135deg, #F0FDF4 0%, #FFF7ED 100%)', border: '1px solid #F0EDE8', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, position: 'relative' }}>
              {/* Map grid lines */}
              <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.4 }} viewBox="0 0 400 380" preserveAspectRatio="xMidYMid slice">
                {[0,1,2,3,4,5].map(i => <line key={`h${i}`} x1="0" y1={i*70} x2="400" y2={i*70} stroke="#D1FAE5" strokeWidth="1"/>)}
                {[0,1,2,3,4,5,6].map(i => <line key={`v${i}`} x1={i*70} y1="0" x2={i*70} y2="380" stroke="#D1FAE5" strokeWidth="1"/>)}
                <rect x="60" y="80" width="80" height="16" rx="4" fill="#A7F3D0" opacity="0.6"/>
                <rect x="180" y="140" width="120" height="16" rx="4" fill="#A7F3D0" opacity="0.6"/>
                <rect x="100" y="220" width="90" height="16" rx="4" fill="#A7F3D0" opacity="0.6"/>
                <rect x="240" y="280" width="100" height="16" rx="4" fill="#A7F3D0" opacity="0.6"/>
                <rect x="40" y="160" width="60" height="60" rx="6" fill="#FFEDD5" opacity="0.7"/>
                <rect x="280" y="100" width="80" height="50" rx="6" fill="#FFEDD5" opacity="0.7"/>
              </svg>

              {/* Pin */}
              <motion.div
                animate={{ y: [0, -8, 0] }} transition={{ duration: 2, repeat: Infinity }}
                style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}
              >
                <div style={{ width: 52, height: 52, borderRadius: '50%', background: '#F97316', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, boxShadow: '0 6px 20px rgba(249,115,22,0.35)' }}>☕</div>
                <div style={{ width: 0, height: 0, borderLeft: '8px solid transparent', borderRight: '8px solid transparent', borderTop: '14px solid #F97316', marginTop: -1 }} />
              </motion.div>
              <div style={{ background: 'rgba(255,255,255,0.9)', borderRadius: 12, padding: '8px 16px', position: 'relative', zIndex: 1, backdropFilter: 'blur(4px)' }}>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 14, color: '#1C1917' }}>Joe's Cafe</div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: '#78716C' }}>42 Garden Street, E1</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
