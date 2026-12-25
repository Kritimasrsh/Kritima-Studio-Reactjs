
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { formatPrice } from '../utils/formatPrice';
import './Checkout.css';

const provinces = ['Koshi', 'Madhesh', 'Bagmati', 'Gandaki', 'Lumbini', 'Karnali', 'Sudurpashchim'];

function Checkout() {
  const { cart, subtotal, clearCart } = useCart();
  const { user, addresses, saveAddress, addOrder } = useAuth();
  const [order, setOrder] = useState(null);
  const [selectedAddress, setSelectedAddress] = useState(() => addresses.find(item => item.isDefault)?.id || '');
  const [form, setForm] = useState(() => {
    const saved = addresses.find(item => item.isDefault);
    return {
      fullName: saved?.fullName || user.name,
      email: user.email,
      phone: saved?.phone || user.phone || '',
      province: saved?.province || '',
      district: saved?.district || '',
      city: saved?.city || '',
      ward: saved?.ward || '',
      address: saved?.address || ''
    };
  });
  const [saveDelivery, setSaveDelivery] = useState(false);
  const delivery = cart.length ? 150 : 0;
  const total = subtotal + delivery;

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setSelectedAddress('');
  }

  //Select saved address
  function handleAddress(id) {
    setSelectedAddress(id);
    setSaveDelivery(false);
    const saved = addresses.find(item => item.id === id);
    setForm({
      fullName: saved?.fullName || user.name,
      email: user.email,
      phone: saved?.phone || user.phone || '',
      province: saved?.province || '',
      district: saved?.district || '',
      city: saved?.city || '',
      ward: saved?.ward || '',
      address: saved?.address || ''
    });
  }

  //Place demo order
  function handleSubmit(e) {
    e.preventDefault();
    if (!cart.length) return;
    const deliveryAddress = {
      fullName: form.fullName.trim(), phone: form.phone,
      province: form.province, district: form.district,
      city: form.city, ward: form.ward, address: form.address
    };
    const newOrder = {
      id: `KS-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
      date: new Date().toISOString(),
      name: form.fullName,
      email: form.email,
      items: cart.map(item => ({ ...item })),
      subtotal, delivery, total,
      status: 'Processing',
      payment: 'cod',
      deliveryAddress
    };
    if (saveDelivery && !selectedAddress) saveAddress(deliveryAddress);
    addOrder(newOrder);
    setOrder(newOrder);
    clearCart();
    window.scrollTo(0, 0);
  }

  //Order confirmation
  if (order) return (
    <section className="checkout-empty">
      <CheckCircle size={45} strokeWidth={1}/>
      <h1>Thank you, {order.name}.</h1>
      <p>Your demo order has been placed.</p>
      <p>Order reference: {order.id}</p>
      <p>Total: {formatPrice(order.total)}</p>
      <Link to="/orders">VIEW MY ORDERS</Link>
      <Link to="/shop">CONTINUE SHOPPING</Link>
    </section>
  );

  //Empty bag
  if (!cart.length) return (
    <section className="checkout-empty">
      <h1>Your bag is empty.</h1>
      <Link to="/shop">EXPLORE COLLECTION</Link>
    </section>
  );

  return (
    <section className="checkout-page">
      <Link to="/cart" className="checkout-back"><ArrowLeft size={16}/> Back to bag</Link>
      <header className="checkout-heading">
        <p>KRITIMA STUDIO / CHECKOUT</p>
        <h1>Complete your order.</h1>
      </header>
      <form className="checkout-layout" onSubmit={handleSubmit}>
        <div className="checkout-details">
          {/*Contact information*/}
          <div className="checkout-section">
            <h2>01 / Contact information</h2>
            <div className="checkout-fields">
              <label className="full-field">Full name
                <input name="fullName" value={form.fullName} onChange={handleChange} autoComplete="name" required/>
              </label>
              <label>Email address
                <input type="email" name="email" value={form.email} readOnly/>
              </label>
              <label>Mobile number
                <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="98XXXXXXXX" autoComplete="tel" pattern="(\+977[ ]?)?9[0-9]{9}" required/>
              </label>
            </div>
          </div>
          {/*Delivery address*/}
          <div className="checkout-section">
            <h2>02 / Delivery address</h2>
            <div className="checkout-fields">
              {!!addresses.length && (
                <label className="full-field">Saved addresses
                  <select value={selectedAddress} onChange={e => handleAddress(e.target.value)}>
                    <option value="">Enter a new address</option>
                    {addresses.map(item => (
                      <option key={item.id} value={item.id}>{item.address}, {item.city}{item.isDefault ? ' (Default)' : ''}</option>
                    ))}
                  </select>
                </label>
              )}
              <label className="full-field">Country<input value="Nepal" readOnly/></label>
              <label>Province
                <select name="province" value={form.province} onChange={handleChange} required>
                  <option value="">Select province</option>
                  {provinces.map(item => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label>District
                <input name="district" value={form.district} onChange={handleChange} placeholder="Enter district" required/>
              </label>
              <label>Municipality / City
                <input name="city" value={form.city} onChange={handleChange} placeholder="Enter municipality or city" required/>
              </label>
              <label>Ward number
                <input type="number" name="ward" value={form.ward} onChange={handleChange} min="1" max="35" required/>
              </label>
              <label className="full-field">Street / Tole
                <input name="address" value={form.address} onChange={handleChange} placeholder="Street, tole or nearby landmark" required/>
              </label>
            </div>
            {!selectedAddress && (
              <label className="checkout-payment">
                <input type="checkbox" checked={saveDelivery} onChange={e => setSaveDelivery(e.target.checked)}/>
                <span>Save this address for future orders</span>
              </label>
            )}
          </div>
          {/*Payment*/}
          <div className="checkout-section">
            <h2>03 / Payment method</h2>
            <label className="checkout-payment">
              <input type="radio" name="payment" value="cod" defaultChecked/>
              <div>
                <strong>Cash on Delivery</strong>
                <p>Pay when you receive your order.</p>
              </div>
            </label>
          </div>
        </div>
        {/*Order summary*/}
        <aside className="checkout-summary">
          <h2>Order summary</h2>
          <div className="checkout-items">
            {cart.map(item => (
              <div className="checkout-item" key={item.cartId}>
                <img src={item.image} alt={item.name}/>
                <div>
                  <h3>{item.name}</h3>
                  <p>Size: {item.size}</p>
                  <p>Quantity: {item.quantity}</p>
                </div>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="checkout-costs">
            <div><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div><span>Delivery (demo rate)</span><span>{formatPrice(delivery)}</span></div>
            <div className="checkout-total"><strong>Total</strong><strong>{formatPrice(total)}</strong></div>
          </div>
          <button type="submit" className="place-order">PLACE ORDER</button>
          <p className="checkout-note">Demo checkout · No actual order will be sent.</p>
        </aside>
      </form>
    </section>
  );
}

export default Checkout;
