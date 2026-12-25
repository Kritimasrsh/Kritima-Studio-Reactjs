import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import CategoryNav from './components/layout/CategoryNav';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Wishlist from './pages/Wishlist';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Auth from './pages/Auth';
import Profile from './pages/Profile';
import Orders from './pages/Orders';
import About from './pages/About';
import Contact from './pages/Contact';
import { useAuth } from './context/AuthContext';
import useSmoothScroll from './hooks/useSmoothScroll';
import './App.css';

//Protected routes
function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  return isAuthenticated ? children : <Navigate to="/login" state={{ from: location.pathname }} replace/>;
}

//Temporary pages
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
      <Navbar/>
      <CategoryNav/>
      <main>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/shop" element={<Shop/>}/>
          <Route path="/product/:id" element={<ProductDetail/>}/>
          <Route path="/wishlist" element={<Wishlist/>}/>
          <Route path="/cart" element={<Cart/>}/>
          <Route path="/checkout" element={<ProtectedRoute><Checkout/></ProtectedRoute>}/>
          <Route path="/login" element={<Auth/>}/>
          <Route path="/register" element={<Auth/>}/>
          <Route path="/profile" element={<ProtectedRoute><Profile/></ProtectedRoute>}/>
          <Route path="/orders" element={<ProtectedRoute><Orders/></ProtectedRoute>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/contact" element={<Contact/>}/>
          <Route path="/shipping-returns" element={<Page title="Shipping & Returns"/>}/>
          <Route path="/faqs" element={<Page title="FAQs"/>}/>
          <Route path="*" element={<Page title="Page Not Found"/>}/>
        </Routes>
      </main>
    </>
  );
}

export default App;