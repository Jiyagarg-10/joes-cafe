import { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

function CartItem({ item }) {
  const { removeItem, updateQty } = useCart();
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
      style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: '1px solid #F5F3F0' }}
    >
      <div style={{ width: 44, height: 44, borderRadius: 12, background: '#FAFAF8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>{item.emoji}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 14, color: '#1C1917', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.name}</div>
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#A8A29E' }}>£{item.price.toFixed(2)} each</div>
      </div>
      {/* Qty controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <motion.button whileTap={{ scale: 0.85 }} onClick={() => updateQty(item.id, item.qty - 1)}
          style={{ width: 28, height: 28, borderRadius: '50%', border: '1.5px solid #E7E5E4', background: '#fff', cursor: 'pointer', fontWeight: 700, fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#44403C' }}>−</motion.button>
        <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 14, color: '#1C1917', minWidth: 18, textAlign: 'center' }}>{item.qty}</span>
        <motion.button whileTap={{ scale: 0.85 }} onClick={() => updateQty(item.id, item.qty + 1)}
          style={{ width: 28, height: 28, borderRadius: '50%', border: '1.5px solid #E7E5E4', background: '#fff', cursor: 'pointer', fontWeight: 700, fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#44403C' }}>+</motion.button>
      </div>
      <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 14, color: '#F97316', minWidth: 48, textAlign: 'right' }}>£{(item.price * item.qty).toFixed(2)}</div>
      <motion.button whileTap={{ scale: 0.85 }} onClick={() => removeItem(item.id)}
        aria-label={`Remove ${item.name}`}
        style={{ width: 28, height: 28, borderRadius: '50%', border: 'none', background: '#FEE2E2', cursor: 'pointer', color: '#EF4444', fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>×</motion.button>
    </motion.div>
  );
}

export default function Cart() {
  const { items, total, cartOpen, setCartOpen, setCheckoutStep, count } = useCart();
  const overlayRef = useRef(null);

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          {/* Overlay */}
          <motion.div
            ref={overlayRef}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 200, backdropFilter: 'blur(2px)' }}
            aria-hidden="true"
          />
          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            style={{ position: 'fixed', top: 0, right: 0, bottom: 0, width: '100%', maxWidth: 420, background: '#fff', zIndex: 201, display: 'flex', flexDirection: 'column', boxShadow: '-8px 0 40px rgba(0,0,0,0.12)' }}
            role="dialog" aria-label="Shopping cart" aria-modal="true"
          >
            {/* Header */}
            <div style={{ padding: '20px 24px', borderBottom: '1px solid #F0EDE8', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 20, color: '#1C1917', margin: 0 }}>Your Order</h2>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#A8A29E', margin: '2px 0 0' }}>{count} item{count !== 1 ? 's' : ''}</p>
              </div>
              <motion.button whileTap={{ scale: 0.9 }} onClick={() => setCartOpen(false)}
                style={{ width: 36, height: 36, borderRadius: '50%', border: '1.5px solid #E7E5E4', background: '#FAFAF8', cursor: 'pointer', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#44403C' }}
                aria-label="Close cart">×</motion.button>
            </div>

            {/* Items */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '8px 24px' }}>
              {items.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px 0' }}>
                  <div style={{ fontSize: 52, marginBottom: 12 }}>🛒</div>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 18, color: '#1C1917', marginBottom: 6 }}>Your cart is empty</p>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#A8A29E' }}>Add something delicious from the menu!</p>
                  <motion.button whileTap={{ scale: 0.95 }} onClick={() => { setCartOpen(false); document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' }); }}
                    style={{ marginTop: 20, background: '#F97316', color: '#fff', border: 'none', borderRadius: 24, padding: '12px 24px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>
                    Browse Menu
                  </motion.button>
                </div>
              ) : (
                <AnimatePresence>
                  {items.map(item => <CartItem key={item.id} item={item} />)}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div style={{ padding: '20px 24px', borderTop: '1px solid #F0EDE8', background: '#FAFAF8' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#78716C' }}>Subtotal</span>
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 14, color: '#1C1917' }}>£{total.toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#78716C' }}>Pickup ready in ~5 min</span>
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 14, color: '#5B8C3E' }}>Free</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20, paddingTop: 12, borderTop: '1px solid #E7E5E4' }}>
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 16, color: '#1C1917' }}>Total</span>
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 18, color: '#F97316' }}>£{total.toFixed(2)}</span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02, backgroundColor: '#EA6C0A' }} whileTap={{ scale: 0.97 }}
                  onClick={() => setCheckoutStep('checkout')}
                  style={{ width: '100%', padding: '16px 0', borderRadius: 16, border: 'none', background: '#F97316', color: '#fff', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 16, cursor: 'pointer', boxShadow: '0 6px 20px rgba(249,115,22,0.3)' }}
                >
                  Checkout — £{total.toFixed(2)} →
                </motion.button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
