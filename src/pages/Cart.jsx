import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, Plus, Minus, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';
import './Cart.css';

function Cart() {
  const { cart, cartCount, subtotal, removeFromCart,
    increaseQuantity, decreaseQuantity } = useCart();

  return (
    <section className="cart-page">
      <Link to="/shop" className="cart-back">
        <ArrowLeft size={15} /> Continue shopping
      </Link>
      <div className="cart-heading">
        <p>KRITIMA STUDIO</p>
        <h1>Shopping Bag</h1>
        <span>{cartCount} {cartCount === 1 ? 'item' : 'items'}</span>
      </div>
      {!cart.length ? (
        <div className="cart-empty">
          <ShoppingBag size={36} strokeWidth={1} />
          <h2>Your bag is empty.</h2>
          <p>Find something that feels like you.</p>
          <Link to="/shop" className="cart-primary">EXPLORE THE COLLECTION</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map(item => (
              <article className="cart-item" key={item.cartId}>
                <Link to={`/product/${item.id}`} className="cart-image">
                  <img src={item.image} alt={item.name} />
                </Link>
                <div className="cart-item-info">
                  <Link to={`/product/${item.id}`}><h3>{item.name}</h3></Link>
                  <p>{formatPrice(item.price)}</p>
                  <p>Size: {item.size}</p>
                  <div className="cart-color">
                    Color: <span style={{ backgroundColor: item.color }} />
                  </div>
                  <div className="cart-quantity">
                    <button aria-label="Decrease quantity"
                      disabled={item.quantity === 1}
                      onClick={() => decreaseQuantity(item.cartId)}>
                      <Minus size={13} />
                    </button>
                    <span>{item.quantity}</span>
                    <button aria-label="Increase quantity"
                      onClick={() => increaseQuantity(item.cartId)}>
                      <Plus size={13} />
                    </button>
                  </div>
                </div>
                <div className="cart-item-end">
                  <button aria-label={`Remove ${item.name}`}
                    onClick={() => removeFromCart(item.cartId)}>
                    <X size={18} strokeWidth={1.5} />
                  </button>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </div>
              </article>
            ))}
          </div>
          <aside className="cart-summary">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="summary-row">
              <span>Delivery</span>
              <span>Calculated at checkout</span>
            </div>
            <div className="summary-total">
              <span>Estimated total before delivery</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
            <Link to="/checkout" className="cart-primary">
              PROCEED TO CHECKOUT
            </Link>
            <p className="cart-note">Delivery available across Nepal.</p>
          </aside>
        </div>
      )}
    </section>
  );
}

export default Cart;