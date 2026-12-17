import { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext(null);

// Manage shopping bag actions
function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const item = action.payload;
      const exists = state.find(p => p.cartId === item.cartId);

      return exists
        ? state.map(p => p.cartId === item.cartId
          ? { ...p, quantity: p.quantity + item.quantity }
          : p)
        : [...state, item];
    }

    case 'REMOVE_ITEM':
      return state.filter(p => p.cartId !== action.payload);

    case 'INCREASE':
      return state.map(p => p.cartId === action.payload
        ? { ...p, quantity: p.quantity + 1 }
        : p);

    case 'DECREASE':
      return state.map(p => p.cartId === action.payload
        ? { ...p, quantity: Math.max(1, p.quantity - 1) }
        : p);

    case 'CLEAR_CART':
      return [];

    default:
      return state;
  }
}

// Load saved shopping bag
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem('kritima-cart'));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, [], loadCart);

  // Save shopping bag
  useEffect(() => {
    localStorage.setItem('kritima-cart', JSON.stringify(cart));
  }, [cart]);

  function addToCart(product, size, color, quantity) {
    dispatch({
      type: 'ADD_ITEM',
      payload: {
        ...product,
        cartId: `${product.id}-${size}-${color}`,
        size,
        color,
        quantity
      }
    });
  }

  const removeFromCart = id =>
    dispatch({ type: 'REMOVE_ITEM', payload: id });

  const increaseQuantity = id =>
    dispatch({ type: 'INCREASE', payload: id });

  const decreaseQuantity = id =>
    dispatch({ type: 'DECREASE', payload: id });

  const clearCart = () =>
    dispatch({ type: 'CLEAR_CART' });

  // Calculate totals
  const cartCount = cart.reduce((sum, p) => sum + p.quantity, 0);
  const subtotal = cart.reduce((sum, p) => sum + p.price * p.quantity, 0);

  return (
    <CartContext.Provider value={{
      cart, cartCount, subtotal, addToCart,
      removeFromCart, increaseQuantity, decreaseQuantity, clearCart
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}