import { Routes, Route } from 'react-router-dom';
import Navbar from "./components/layout/Navbar";
import CategoryNav from "./components/layout/CategoryNav";
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Wishlist from './pages/Wishlist';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import useSmoothScroll from './hooks/useSmoothScroll';
import './App.css';

// Temporary pages
function Page({ title }) {
  return (
    <section className="collection-preview">
      <p>KRITIMA STUDIO</p>
      <h2>{title}</h2>
    </section>
  );
}

function App() {
  useSmoothScroll();

  return (
    <>
      <Navbar />
      <CategoryNav />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/about" element={<Page title="About Us" />} />
          <Route path="/contact" element={<Page title="Contact" />} />
          <Route path="/profile" element={<Page title="My Profile" />} />
          <Route path="/orders" element={<Page title="My Orders" />} />
          <Route path="/shipping-returns" element={<Page title="Shipping & Returns" />} />
          <Route path="/faqs" element={<Page title="FAQs" />} />
          <Route path="*" element={<Page title="Page Not Found" />} />
        </Routes>
      </main>
    </>
  );
}

export default App;