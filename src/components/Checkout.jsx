import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

function OrderConfirmed({ onDone }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      style={{ textAlign: 'center', padding: '40px 24px' }}
    >
      <motion.div
        animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
        transition={{ duration: 0.6 }}
        style={{ fontSize: 72, marginBottom: 20 }}
      >🎉</motion.div>
      <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 26, color: '#1C1917', marginBottom: 10 }}>Order confirmed!</h2>
      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: '#78716C', lineHeight: 1.65, marginBottom: 8 }}>
        Your order is being prepared and will be ready for pickup in approximately <strong style={{ color: '#F97316' }}>5 minutes</strong>.
      </p>
      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#A8A29E', marginBottom: 32 }}>
        📍 Joe's Cafe · 42 Garden Street, London E1 2AB
      </p>
      <div style={{ background: '#F0FDF4', borderRadius: 16, padding: '16px 20px', marginBottom: 28, border: '1px solid #BBF7D0' }}>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 15, color: '#15803D', marginBottom: 4 }}>🌱 Order #JC-{Math.floor(Math.random() * 9000 + 1000)}</div>
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#16A34A' }}>We'll see you soon!</div>
      </div>
      <motion.button
        whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
        onClick={onDone}
        style={{ background: '#F97316', color: '#fff', border: 'none', borderRadius: 16, padding: '14px 32px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 15, cursor: 'pointer' }}
      >
        Back to Menu
      </motion.button>
    </motion.div>
  );
}

export default function Checkout() {
  const { items, total, checkoutStep, setCheckoutStep, setCartOpen, clearCart } = useCart();
  const [form, setForm] = useState({ name: '', email: '', notes: '' });
  const [orderType, setOrderType] = useState('pickup');
  const [submitting, setSubmitting] = useState(false);

  if (checkoutStep !== 'checkout' && checkoutStep !== 'confirmed') return null;

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => { setSubmitting(false); setCheckoutStep('confirmed'); }, 1200);
  };

  const handleDone = () => {
    clearCart();
    setCartOpen(false);
    setCheckoutStep('cart');
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', zIndex: 300, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', backdropFilter: 'blur(3px)' }}
        onClick={e => { if (e.target === e.currentTarget && checkoutStep !== 'confirmed') setCheckoutStep('cart'); }}
      >
        <motion.div
          initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
          transition={{ type: 'spring', stiffness: 300, damping: 32 }}
          style={{ background: '#fff', width: '100%', maxWidth: 520, borderRadius: '24px 24px 0 0', maxHeight: '92vh', overflow: 'auto', boxShadow: '0 -12px 48px rgba(0,0,0,0.15)' }}
          role="dialog" aria-label="Checkout" aria-modal="true"
        >
          {checkoutStep === 'confirmed' ? (
            <OrderConfirmed onDone={handleDone} />
          ) : (
            <div style={{ padding: '28px 24px 32px' }}>
              {/* Header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
                <div>
                  <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 22, color: '#1C1917', margin: 0 }}>Checkout</h2>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#A8A29E', margin: '3px 0 0' }}>Almost there!</p>
                </div>
                <motion.button whileTap={{ scale: 0.9 }} onClick={() => setCheckoutStep('cart')}
                  style={{ background: '#FAFAF8', border: '1.5px solid #E7E5E4', borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#44403C' }}
                  aria-label="Back to cart">←</motion.button>
              </div>

              {/* Order summary */}
              <div style={{ background: '#FAFAF8', borderRadius: 16, padding: '14px 16px', marginBottom: 20 }}>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 13, color: '#44403C', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Your Items</div>
                {items.map(item => (
                  <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#78716C', marginBottom: 5 }}>
                    <span>{item.emoji} {item.name} × {item.qty}</span>
                    <span style={{ fontWeight: 600, color: '#1C1917' }}>£{(item.price * item.qty).toFixed(2)}</span>
                  </div>
                ))}
                <div style={{ borderTop: '1px solid #E7E5E4', marginTop: 10, paddingTop: 10, display: 'flex', justifyContent: 'space-between', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 15, color: '#1C1917' }}>
                  <span>Total</span>
                  <span style={{ color: '#F97316' }}>£{total.toFixed(2)}</span>
                </div>
              </div>

              {/* Pickup / Eat in toggle */}
              <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
                {[['pickup', '📦 Pickup'], ['eat-in', '🪑 Eat In']].map(([val, label]) => (
                  <motion.button key={val} whileTap={{ scale: 0.96 }} onClick={() => setOrderType(val)}
                    style={{ flex: 1, padding: '11px 0', borderRadius: 14, border: `2px solid ${orderType === val ? '#F97316' : '#E7E5E4'}`, background: orderType === val ? '#FFF7ED' : '#fff', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 14, color: orderType === val ? '#F97316' : '#78716C', cursor: 'pointer', transition: 'all 0.2s' }}>
                    {label}
                  </motion.button>
                ))}
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {[['name', 'Your name', 'text', true], ['email', 'Email address', 'email', true]].map(([field, placeholder, type, required]) => (
                  <div key={field}>
                    <input
                      id={field} type={type} placeholder={placeholder} required={required}
                      value={form[field]} onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                      style={{ width: '100%', padding: '13px 16px', borderRadius: 14, border: '1.5px solid #E7E5E4', fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#1C1917', background: '#fff', outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.2s' }}
                      onFocus={e => e.target.style.borderColor = '#F97316'}
                      onBlur={e => e.target.style.borderColor = '#E7E5E4'}
                    />
                  </div>
                ))}
                <textarea
                  placeholder="Any notes? (allergies, requests...)"
                  value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                  rows={2}
                  style={{ width: '100%', padding: '13px 16px', borderRadius: 14, border: '1.5px solid #E7E5E4', fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#1C1917', background: '#fff', outline: 'none', resize: 'none', boxSizing: 'border-box', transition: 'border-color 0.2s' }}
                  onFocus={e => e.target.style.borderColor = '#F97316'}
                  onBlur={e => e.target.style.borderColor = '#E7E5E4'}
                />
                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileHover={!submitting ? { scale: 1.02, backgroundColor: '#EA6C0A' } : {}}
                  whileTap={!submitting ? { scale: 0.97 } : {}}
                  style={{ padding: '16px 0', borderRadius: 16, border: 'none', background: submitting ? '#A8A29E' : '#F97316', color: '#fff', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 16, cursor: submitting ? 'not-allowed' : 'pointer', boxShadow: submitting ? 'none' : '0 6px 20px rgba(249,115,22,0.3)', transition: 'background 0.2s' }}
                >
                  {submitting ? '⏳ Placing order...' : `Place Order — £${total.toFixed(2)}`}
                </motion.button>
              </form>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
