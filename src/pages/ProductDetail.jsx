import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Heart, Plus, Minus } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { products } from '../data/products';
import './ProductDetail.css';

function ProductDetail() {
  const { id } = useParams();
  const product = products.find(p => String(p.id) === id);

  // Handle invalid product IDs
  if (!product) return (
    <div className="product-not-found">
      <h2>Product not found.</h2>
      <Link to="/shop">Return to shop</Link>
    </div>
  );

  return <ProductView key={product.id} product={product} />;
}

function ProductView({ product }) {
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');

  // Global wishlist
  const { isLiked, toggleWishlist } = useWishlist();
  const liked = isLiked(product.id);

  // Sizes based on category
  const sizes = product.category === 'footwear'
    ? ['36', '37', '38', '39', '40', '41']
    : product.category === 'accessories'
      ? ['One Size']
      : ['XS', 'S', 'M', 'L', 'XL'];

  // Validate product selection
  function handleAddToBag() {
    if (!size) {
      setMessage('Please select a size.');
      return;
    }
    setMessage('Selection ready. Shopping bag coming soon.');
  }

  return (
    <section className="product-detail">
      <Link to="/shop" className="detail-back">
        <ArrowLeft size={16} /> Back to shop
      </Link>

      <div className="detail-layout">
        {/* Product image */}
        <div className="detail-image">
          <img src={product.image} alt={product.name} />
          {product.isNew && <span className="detail-tag">NEW</span>}
        </div>

        {/* Product information */}
        <div className="detail-content">
          <p className="detail-label">KRITIMA STUDIO / COLLECTION 2026</p>
          <h1>{product.name}</h1>
          <p className="detail-price">${product.price.toFixed(2)}</p>

          <p className="detail-description">
            A considered addition to your everyday wardrobe.
            Designed for individual expression and effortless styling.
          </p>

          {/* Color selection */}
          <div className="detail-option">
            <p>SELECT COLOR</p>
            <div className="detail-colors">
              {product.colors.map(c => (
                <button key={c}
                  className={color === c ? 'selected-color' : ''}
                  style={{ backgroundColor: c }}
                  aria-label={`Select color ${c}`}
                  aria-pressed={color === c}
                  onClick={() => { setColor(c); setMessage(''); }}
                />
              ))}
            </div>
          </div>

          {/* Size selection */}
          <div className="detail-option">
            <p>SELECT SIZE</p>
            <div className="detail-sizes">
              {sizes.map(s => (
                <button key={s}
                  className={size === s ? 'selected-size' : ''}
                  aria-pressed={size === s}
                  onClick={() => { setSize(s); setMessage(''); }}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity selection */}
          <div className="detail-option">
            <p>QUANTITY</p>
            <div className="detail-quantity">
              <button aria-label="Decrease quantity"
                disabled={quantity === 1}
                onClick={() => setQuantity(q => Math.max(1, q - 1))}>
                <Minus size={15} />
              </button>

              <span>{quantity}</span>

              <button aria-label="Increase quantity"
                onClick={() => setQuantity(q => q + 1)}>
                <Plus size={15} />
              </button>
            </div>
          </div>

          {/* Product actions */}
          <div className="detail-actions">
            <button className="add-to-bag" onClick={handleAddToBag}>
              ADD TO BAG — ${(product.price * quantity).toFixed(2)}
            </button>

            <button className="detail-heart"
              aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
              aria-pressed={liked}
              onClick={() => toggleWishlist(product.id)}>
              <Heart size={21} fill={liked ? 'currentColor' : 'none'} />
            </button>
          </div>

          {message && (
            <p className="detail-message" role="status">{message}</p>
          )}

          {/* Additional information */}
          <details>
            <summary>Product details</summary>
            <p>{product.name} from the KRITIMA STUDIO collection.</p>
          </details>

          <details>
            <summary>Shipping & Returns</summary>
            <p>Shipping and return information will be available soon.</p>
          </details>
        </div>
      </div>
    </section>
  );
}

export default ProductDetail;