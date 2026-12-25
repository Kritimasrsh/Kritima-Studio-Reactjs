
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Package, ArrowUpRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { formatPrice } from '../utils/formatPrice';
import { AccountSidebar } from './Profile';
import './Profile.css';

const statuses = ['All Orders', 'Processing', 'Shipped', 'Delivered'];

function OrderCard({ order }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="account-panel">
      <div className="order-header">
        <div>
          <h3>{order.id}</h3>
          <p>{new Date(order.date).toLocaleDateString('en-NP')}</p>
        </div>
        <span className="order-status-label">{order.status}</span>
      </div>
      {order.items.map(item => (
        <div className="order-product" key={item.cartId}>
          <Link to={`/product/${item.id}`}><img src={item.image} alt={item.name}/></Link>
          <div>
            <Link to={`/product/${item.id}`}><h4>{item.name}</h4></Link>
            <p>Size: {item.size}</p>
            <p>Quantity: {item.quantity}</p>
          </div>
          <span>{formatPrice(item.price * item.quantity)}</span>
        </div>
      ))}
      <div className="order-footer">
        <strong>Total: {formatPrice(order.total)}</strong>
        <button aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Hide details' : 'View details'}
        </button>
      </div>
      {expanded && (
        <div className="order-details">
          <h4>Delivery information</h4>
          <p>{order.deliveryAddress.fullName}</p>
          <p>{order.deliveryAddress.phone}</p>
          <p>{order.deliveryAddress.address}, Ward {order.deliveryAddress.ward}</p>
          <p>{order.deliveryAddress.city}, {order.deliveryAddress.district}</p>
          <p>{order.deliveryAddress.province}, Nepal</p>
          <h4>Payment method</h4>
          <p>Cash on Delivery</p>
          <p>Subtotal: {formatPrice(order.subtotal)}</p>
          <p>Delivery: {formatPrice(order.delivery)}</p>
          <p>Demo order — no actual shipment.</p>
        </div>
      )}
    </article>
  );
}

function Orders() {
  const { orders } = useAuth();
  const [params] = useSearchParams();
  const status = statuses.includes(params.get('status')) ? params.get('status') : 'All Orders';
  const filtered = status === 'All Orders' ? orders : orders.filter(order => order.status === status);

  return (
    <section className="account-page">
      <div className="account-breadcrumb"><Link to="/">Home</Link> / <Link to="/profile">My Account</Link> / My Orders</div>
      <div className="account-layout">
        <AccountSidebar active="My Orders"/>
        <div className="account-content">
          <header className="account-heading">
            <p>YOUR PURCHASES / KRITIMA STUDIO</p>
            <h1>My Orders.</h1>
            <span>View your purchase history and order details.</span>
          </header>
          <div className="order-tabs">
            {statuses.map(item => (
              <Link key={item} to={item === 'All Orders' ? '/orders' : `/orders?status=${item}`} className={status === item ? 'active' : ''}>{item}</Link>
            ))}
          </div>
          {filtered.length ? filtered.map(order => <OrderCard key={order.id} order={order}/>) : (
            <div className="account-panel account-empty">
              <Package size={45} strokeWidth={1}/>
              <h2>No orders found.</h2>
              <p>{status === 'All Orders' ? 'Your purchases will appear here.' : `You have no ${status.toLowerCase()} orders.`}</p>
              <Link to="/shop" className="account-primary">EXPLORE COLLECTION <ArrowUpRight size={16}/></Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Orders;
