import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

export default function Header() {
  const { count, setCartOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Menu', href: '#menu' },
    { label: 'About', href: '#about' },
    { label: 'Find Us', href: '#find-us' },
  ];

  const scrollTo = href => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <motion.header
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? 'rgba(255,255,255,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid #F0EDE8' : 'none',
        transition: 'all 0.3s ease',
        padding: '0 24px',
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
        {/* Logo */}
        <motion.a
          href="#"
          onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}
          whileHover={{ scale: 1.03 }}
        >
          {/* Animated salad bowl badge */}
          <motion.div
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 28, flexShrink: 0,
            }}
          >
            🥑
          </motion.div>

          {/* Letter-stagger wordmark */}
          <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 18, color: '#1C1917', letterSpacing: '-0.02em', display: 'flex' }}>
            {["J","o","e","'","s"," "].map((char, i) => (
              <motion.span key={i}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.055, duration: 0.3, ease: 'easeOut' }}
                style={{ display: 'inline-block' }}
              >{char}</motion.span>
            ))}
            {["C","a","f","e"].map((char, i) => (
              <motion.span key={i}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: (i + 6) * 0.055, duration: 0.3, ease: 'easeOut' }}
                style={{ display: 'inline-block', color: '#F97316' }}
              >{char}</motion.span>
            ))}
          </span>
        </motion.a>

        {/* Desktop Nav */}
        <nav style={{ display: 'flex', gap: 32, alignItems: 'center' }} aria-label="Main navigation">
          {navLinks.map(link => (
            <motion.a
              key={link.label}
              href={link.href}
              onClick={e => { e.preventDefault(); scrollTo(link.href); }}
              style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 500, color: '#44403C', textDecoration: 'none' }}
              whileHover={{ color: '#F97316', y: -1 }}
              className="desktop-nav-link"
            >
              {link.label}
            </motion.a>
          ))}

          {/* Cart */}
          <motion.button
            onClick={() => setCartOpen(true)}
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            style={{ background: 'none', border: 'none', cursor: 'pointer', position: 'relative', display: 'flex', alignItems: 'center', gap: 6, padding: '8px 12px', borderRadius: 20, background: '#FFF7ED' }}
            aria-label={`Cart, ${count} items`}
          >
            <span style={{ fontSize: 18 }}>🛒</span>
            <AnimatePresence>
              {count > 0 && (
                <motion.span
                  key={count}
                  initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                  style={{ position: 'absolute', top: 2, right: 2, background: '#F97316', color: '#fff', borderRadius: '50%', width: 18, height: 18, fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Inter', sans-serif" }}
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Order CTA */}
          <motion.button
            onClick={() => scrollTo('#menu')}
            whileHover={{ scale: 1.05, backgroundColor: '#EA6C0A' }} whileTap={{ scale: 0.95 }}
            style={{ background: '#F97316', color: '#fff', border: 'none', borderRadius: 24, padding: '10px 20px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 14, cursor: 'pointer' }}
            className="desktop-cta"
          >
            Order Online
          </motion.button>
        </nav>

        {/* Mobile: cart + hamburger */}
        <div style={{ display: 'none', alignItems: 'center', gap: 12 }} className="mobile-header-actions">
          <motion.button
            onClick={() => setCartOpen(true)}
            whileTap={{ scale: 0.9 }}
            style={{ background: 'none', border: 'none', cursor: 'pointer', position: 'relative', fontSize: 22 }}
            aria-label={`Cart, ${count} items`}
          >
            🛒
            <AnimatePresence>
              {count > 0 && (
                <motion.span
                  key={count}
                  initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                  style={{ position: 'absolute', top: -4, right: -4, background: '#F97316', color: '#fff', borderRadius: '50%', width: 18, height: 18, fontSize: 10, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Inter', sans-serif" }}
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
          <motion.button
            onClick={() => setMobileOpen(o => !o)}
            whileTap={{ scale: 0.9 }}
            style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 5, padding: 4 }}
            aria-label="Toggle menu"
          >
            {[0, 1, 2].map(i => (
              <motion.span
                key={i}
                animate={mobileOpen ? (i === 1 ? { opacity: 0 } : i === 0 ? { rotate: 45, y: 9 } : { rotate: -45, y: -9 }) : { rotate: 0, y: 0, opacity: 1 }}
                style={{ display: 'block', width: 22, height: 2, background: '#1C1917', borderRadius: 2 }}
              />
            ))}
          </motion.button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            style={{ background: '#fff', borderTop: '1px solid #F0EDE8', overflow: 'hidden' }}
          >
            <div style={{ padding: '16px 24px 24px', display: 'flex', flexDirection: 'column', gap: 4 }}>
              {navLinks.map(link => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={e => { e.preventDefault(); scrollTo(link.href); }}
                  whileHover={{ x: 4, color: '#F97316' }}
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: 18, color: '#1C1917', textDecoration: 'none', padding: '10px 0', borderBottom: '1px solid #F5F3F0' }}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.button
                onClick={() => scrollTo('#menu')}
                whileTap={{ scale: 0.97 }}
                style={{ background: '#F97316', color: '#fff', border: 'none', borderRadius: 24, padding: '14px 20px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 16, cursor: 'pointer', marginTop: 12 }}
              >
                Order Online
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
