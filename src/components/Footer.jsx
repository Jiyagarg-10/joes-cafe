import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer style={{ background: '#1C1917', color: '#fff', padding: '60px 24px 32px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 40, marginBottom: 48 }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                style={{ fontSize: 28 }}
              >🥑</motion.div>
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 18, color: '#fff' }}>Joe's <span style={{ color: '#F97316' }}>Cafe</span></span>
            </div>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, lineHeight: 1.7, color: '#A8A29E', maxWidth: 220 }}>Fresh food, great coffee, good vibes. Every day.</p>
            <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
              {['📸', '🐦', '📘'].map((icon, i) => (
                <motion.div key={i} whileHover={{ scale: 1.15, y: -2 }}
                  style={{ width: 36, height: 36, borderRadius: '50%', background: '#2C2926', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, cursor: 'pointer' }}>
                  {icon}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Menu */}
          <div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 13, color: '#78716C', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 14 }}>Menu</div>
            {['Salad Bowls', 'Toasts', 'Coffee', 'Matcha'].map(item => (
              <motion.a key={item} href="#menu" onClick={e => { e.preventDefault(); document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' }); }}
                whileHover={{ x: 3, color: '#F97316' }}
                style={{ display: 'block', fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#A8A29E', textDecoration: 'none', marginBottom: 10, transition: 'color 0.2s' }}>
                {item}
              </motion.a>
            ))}
          </div>

          {/* Hours */}
          <div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 13, color: '#78716C', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 14 }}>Hours</div>
            {[['Mon – Fri', '7am – 8pm'], ['Saturday', '8am – 7pm'], ['Sunday', '9am – 5pm']].map(([day, hrs]) => (
              <div key={day} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, maxWidth: 200 }}>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#78716C' }}>{day}</span>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#A8A29E' }}>{hrs}</span>
              </div>
            ))}
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 13, color: '#78716C', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 14 }}>Contact</div>
            {[['📍', '42 Garden Street, London E1 2AB'], ['📞', '020 7946 0123'], ['✉️', 'hello@joescafe.co']].map(([icon, val]) => (
              <div key={val} style={{ display: 'flex', gap: 8, marginBottom: 10, alignItems: 'flex-start' }}>
                <span style={{ fontSize: 14, marginTop: 1 }}>{icon}</span>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#A8A29E', lineHeight: 1.5 }}>{val}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ borderTop: '1px solid #2C2926', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#57534E', margin: 0 }}>© {new Date().getFullYear()} Joe's Cafe. Made with ☕ in London.</p>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#57534E', margin: 0 }}>Privacy · Terms · Allergen info</p>
        </div>
      </div>
    </footer>
  );
}
