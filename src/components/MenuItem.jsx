import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import DishPreview from './DishPreview';

export default function MenuItem({ item }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -5, boxShadow: '0 20px 48px rgba(0,0,0,0.09)' }}
      style={{ background: '#fff', borderRadius: 20, border: '1px solid #F0EDE8', overflow: 'hidden', display: 'flex', flexDirection: 'column', cursor: 'default', transition: 'box-shadow 0.2s' }}
    >
      {/* Animated dish preview */}
      <div style={{ position: 'relative' }}>
        <DishPreview category={item.category} colors={item.colors} emoji={item.emoji} />
        {item.tag && (
          <div style={{ position: 'absolute', top: 10, left: 10, background: '#1C1917', color: '#fff', borderRadius: 20, padding: '4px 10px', fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.02em' }}>
            {item.tag}
          </div>
        )}
      </div>

      {/* Card body */}
      <div style={{ padding: '16px 18px 18px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6, gap: 8 }}>
          <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 16, color: '#1C1917', lineHeight: 1.2, margin: 0 }}>{item.name}</h3>
          <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 16, color: '#F97316', whiteSpace: 'nowrap' }}>£{item.price.toFixed(2)}</span>
        </div>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, lineHeight: 1.6, color: '#78716C', flex: 1, marginBottom: 14 }}>{item.desc}</p>

        <motion.button
          onClick={handleAdd}
          whileTap={{ scale: 0.93 }}
          style={{ width: '100%', padding: '11px 0', borderRadius: 14, border: 'none', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 14, transition: 'background 0.2s', background: added ? '#5B8C3E' : '#F97316', color: '#fff' }}
          aria-label={`Add ${item.name} to cart`}
        >
          <AnimatePresence mode="wait">
            {added ? (
              <motion.span key="added" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }}>
                ✓ Added!
              </motion.span>
            ) : (
              <motion.span key="add" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
                + Add to Cart
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </motion.div>
  );
}
