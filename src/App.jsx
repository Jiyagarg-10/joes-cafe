import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import FindUs from './components/FindUs';
import Footer from './components/Footer';
import './index.css';

export default function App() {
  return (
    <CartProvider>
      <Header />
      <main>
        <Hero />
        <About />
        <Menu />
        <FindUs />
      </main>
      <Footer />
      <Cart />
      <Checkout />
    </CartProvider>
  );
}
