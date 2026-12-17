import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ImageOff } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { formatPrice } from '../utils/formatPrice';

function ProductCard({ product }) {
  const { isLiked, toggleWishlist } = useWishlist();
  const [imageError, setImageError] = useState(false);
  const liked = isLiked(product.id);
  const path = `/product/${product.id}`;

  return (
    <article className="product-card">
      <div className="product-image">
        <Link to={path} aria-label={product.name}>
          {imageError ? (
            <div className="image-placeholder">
              <ImageOff size={25} strokeWidth={1} />
              <span>IMAGE COMING SOON</span>
            </div>
          ) : (
            <img src={product.image} alt={product.name}
              loading="lazy" onError={() => setImageError(true)} />
          )}
        </Link>
        {product.isNew && <span className="product-tag">NEW</span>}
        <button className="wishlist-button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={liked}>
          <Heart size={17} strokeWidth={1.5}
            fill={liked ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="product-info">
        <Link to={path}>{product.name}</Link>
        <span>{formatPrice(product.price)}</span>
      </div>
      <div className="product-colors">
        {product.colors.map(color => (
          <span key={color} style={{ backgroundColor: color }} />
        ))}
      </div>
    </article>
  );
}

export default ProductCard;