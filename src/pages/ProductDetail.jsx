import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Heart, Plus, Minus } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';
import { products } from '../data/products';
import './ProductDetail.css';

//Product route
function ProductDetail() {
  const { id } = useParams();
  const product = products.find(p => String(p.id) === id);

  return product ? <ProductView key={product.id} product={product} /> : (
    <div className="product-not-found">
      <h2>Product not found.</h2>
      <Link to="/shop">Return to shop</Link>
    </div>
  );
}

//Product details
function ProductView({ product }) {
  const { isLiked, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [size, setSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');
  const liked = isLiked(product.id);
  const total = formatPrice(product.price * quantity);
  const sizes = {
    footwear: ['36', '37', '38', '39', '40', '41'],
    accessories: ['One Size']
  }[product.category] || ['XS', 'S', 'M', 'L', 'XL'];

  //Add product to bag
  function handleAddToBag() {
    if (!size) return setMessage('Please select a size.');
    addToCart(product, size, product.colors[0], quantity);
    setMessage('Added to your shopping bag.');
  }

  return (
    <section className="product-detail">
      <Link to="/shop" className="detail-back"><ArrowLeft size={15} /> Back to shop</Link>
      <div className="detail-layout">
        <div className="detail-image">
          <img src={product.image} alt={product.name} />
          {product.isNew && <span className="detail-tag">NEW</span>}
        </div>
        <div className="detail-content">
          <p className="detail-label">KRITIMA STUDIO / COLLECTION 2026</p>
          <h1>{product.name}</h1>
          <p className="detail-price">{formatPrice(product.price)}</p>
          <p className="detail-description">A considered addition to your everyday wardrobe. Designed for individual expression and effortless styling.</p>
          {/*Size selection*/}
          <div className="detail-option">
            <p>SELECT SIZE</p>
            <div className="detail-sizes">
              {sizes.map(item => (
                <button key={item} className={size === item ? 'selected-size' : ''}
                  aria-pressed={size === item}
                  onClick={() => { setSize(item); setMessage(''); }}>{item}</button>
              ))}
            </div>
          </div>
          {/*Quantity selection*/}
          <div className="detail-option">
            <p>QUANTITY</p>
            <div className="detail-quantity">
              <button disabled={quantity === 1} aria-label="Decrease quantity"
                onClick={() => setQuantity(q => Math.max(1, q - 1))}><Minus size={14} /></button>
              <span>{quantity}</span>
              <button aria-label="Increase quantity"
                onClick={() => setQuantity(q => q + 1)}><Plus size={14} /></button>
            </div>
          </div>
          {/*Cart and wishlist*/}
          <div className="detail-actions">
            <button className="add-to-bag" onClick={handleAddToBag}>ADD TO BAG — {total}</button>
            <button className="detail-heart" aria-pressed={liked}
              aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
              onClick={() => toggleWishlist(product.id)}>
              <Heart size={20} fill={liked ? 'currentColor' : 'none'} />
            </button>
          </div>
          {message && (
            <p className="detail-message" role="status">
              {message} {message.startsWith('Added') && <Link to="/cart"><u>View bag</u></Link>}
            </p>
          )}
          <details>
            <summary>Product details</summary>
            <p>Designed for everyday comfort and individual expression.</p>
          </details>
          <details>
            <summary>Shipping & Returns</summary>
            <p>Delivery across Nepal. Shipping charges are calculated at checkout.</p>
          </details>
        </div>
      </div>
    </section>
  );
}

export default ProductDetail;