import { createContext, useContext, useState, useEffect, useRef } from 'react';
import { useToast } from './ToastContext';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const { showToast } = useToast();

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('wishlist'));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const wishlistRef = useRef(wishlist);

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  function toggleWishlist(id) {
    const current = wishlistRef.current;
    const liked = current.includes(id);

    const updated = liked
      ? current.filter(item => item !== id)
      : [...current, id];

    wishlistRef.current = updated;
    setWishlist(updated);

    showToast(
      liked ? 'Removed from your wishlist.' : 'Saved to your wishlist.',
      liked ? 'info' : 'success'
    );
  }

  const isLiked = id => wishlist.includes(id);

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isLiked }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}