import { Link } from 'react-router-dom';
import { Heart, ArrowLeft } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { products } from '../data/products';
import ProductCard from '../components/common/ProductCard';
import './Shop.css';
import './Wishlist.css';

function Wishlist() {
  const { wishlist } = useWishlist();

  // Find saved products
  const savedProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <section className="shop wishlist-page">
      <div className="shop-navigation">
        <Link to="/shop" className="back-home">
          <ArrowLeft size={15} /> Continue shopping
        </Link>
      </div>

      <div className="shop-heading">
        <p>YOUR PERSONAL COLLECTION</p>
        <h1>My Wishlist</h1>
        <span>A collection of pieces that feel like you.</span>
      </div>

      <div className="shop-toolbar">
        <span>
          {savedProducts.length} saved {savedProducts.length === 1 ? 'item' : 'items'}
        </span>
      </div>

      {/* Saved products */}
      {savedProducts.length > 0 ? (
        <div className="product-grid">
          {savedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="wishlist-empty">
          <Heart size={35} strokeWidth={1} />
          <h2>Nothing saved. Yet.</h2>
          <p>Keep your favorite pieces in one place.</p>
          <Link to="/shop">EXPLORE THE COLLECTION</Link>
        </div>
      )}
    </section>
  );
}

export default Wishlist;