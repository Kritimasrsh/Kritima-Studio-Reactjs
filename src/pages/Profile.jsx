import { useState } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import {
  LayoutDashboard, ShoppingBag, Heart, UserRound, MapPin, LogOut,
  Package, Truck, PackageCheck, ArrowUpRight, Plus, Pencil, Trash2,
  Check, X, ChevronRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import './Profile.css';

const provinces = ['Koshi', 'Madhesh', 'Bagmati', 'Gandaki', 'Lumbini', 'Karnali', 'Sudurpashchim'];

//Sidebar
export function AccountSidebar({ active }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const links = [
    ['Overview', '/profile', LayoutDashboard],
    ['My Orders', '/orders', ShoppingBag],
    ['Wishlist', '/wishlist', Heart],
    ['Personal Details', '/profile?tab=details', UserRound],
    ['Address Book', '/profile?tab=addresses', MapPin]
  ];

  function handleLogout() {
    if (!window.confirm('Are you sure you want to sign out?')) return;
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <aside className="account-sidebar">
      <div className="account-identity">
        <h3>Hi, {user.name.split(' ')[0]}.</h3>
        <p>{user.email}</p>
      </div>
      <nav className="account-nav" aria-label="Account navigation">
        {links.map(([label, path, Icon]) => (
          <Link key={label} to={path}
            className={active === label ? 'active' : ''}
            aria-current={active === label ? 'page' : undefined}>
            <Icon size={18} strokeWidth={1.5}/>
            <span>{label}</span>
            {active === label && <ChevronRight size={15}/>}
          </Link>
        ))}
      </nav>
      <button className="account-logout" onClick={handleLogout}>
        <LogOut size={18} strokeWidth={1.5}/> Sign Out
      </button>
    </aside>
  );
}

//Overview
function Overview() {
  const { user, orders, addresses } = useAuth();
  const { wishlist } = useWishlist();
  const address = addresses.find(item => item.isDefault) || addresses[0];
  const statuses = [
    ['Processing', Package],
    ['Shipped', Truck],
    ['Delivered', PackageCheck]
  ];

  return (
    <>
      <section className="account-section">
        <div className="account-panel-heading">
          <h2>Order overview</h2>
          <Link to="/orders">View all <ArrowUpRight size={14}/></Link>
        </div>
        <div className="account-status-grid">
          {statuses.map(([status, Icon]) => (
            <Link key={status} to={`/orders?status=${status}`} className="account-status">
              <Icon size={27} strokeWidth={1.3}/>
              <strong>{orders.filter(item => item.status === status).length}</strong>
              <span>{status}</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="account-section">
        <div className="account-panel-heading">
          <h2>Personal information</h2>
          <Link to="/profile?tab=details">Edit details <Pencil size={13}/></Link>
        </div>
        <div className="account-info">
          <div><span>Full name</span><p>{user.name}</p></div>
          <div><span>Email address</span><p>{user.email}</p></div>
          <div><span>Mobile number</span><p>{user.phone || 'Not added'}</p></div>
        </div>
      </section>
      <section className="account-section">
        <div className="account-panel-heading">
          <h2>Delivery address</h2>
          <Link to="/profile?tab=addresses">Manage <ArrowUpRight size={14}/></Link>
        </div>
        <div className="account-delivery">
          <MapPin size={25} strokeWidth={1.3}/>
          {address ? (
            <div>
              <h3>{address.fullName}</h3>
              <p>{address.address}, Ward {address.ward}</p>
              <p>{address.city}, {address.district}, {address.province}</p>
              <p>{address.phone}</p>
            </div>
          ) : (
            <div>
              <h3>No saved addresses</h3>
              <p>Add an address for faster checkout.</p>
              <Link to="/profile?tab=addresses"><Plus size={14}/> Add address</Link>
            </div>
          )}
        </div>
      </section>
      <Link to="/wishlist" className="account-wishlist-link">
        <Heart size={23} strokeWidth={1.4}/>
        <div>
          <h3>My Wishlist</h3>
          <p>{wishlist.length} saved {wishlist.length === 1 ? 'piece' : 'pieces'}</p>
        </div>
        <ArrowUpRight size={19}/>
      </Link>
    </>
  );
}

//Personal details
function PersonalDetails() {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone || '');
  const [saved, setSaved] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    updateProfile({ name, phone });
    setSaved(true);
  }

  return (
    <section className="account-section">
      <div className="account-panel-heading"><h2>Personal details</h2></div>
      <p className="account-description">Manage your personal information.</p>
      <form className="account-form" onSubmit={handleSubmit}>
        <label>Full name
          <input value={name} onChange={e => { setName(e.target.value); setSaved(false); }} required/>
        </label>
        <label>Email address
          <input type="email" value={user.email} readOnly/>
        </label>
        <label>Mobile number
          <input type="tel" value={phone} placeholder="98XXXXXXXX"
            pattern="(\+977[ ]?)?9[0-9]{9}"
            onChange={e => { setPhone(e.target.value); setSaved(false); }}/>
        </label>
        <button className="account-primary" type="submit">SAVE CHANGES</button>
        {saved && <p className="account-success" role="status"><Check size={16}/> Your details have been updated.</p>}
      </form>
    </section>
  );
}

//Address book
function AddressBook() {
  const { user, addresses, saveAddress, removeAddress, setDefaultAddress } = useAuth();
  const [editing, setEditing] = useState(null);

  function newAddress() {
    setEditing({
      fullName: user.name, phone: user.phone || '', province: '',
      district: '', city: '', ward: '', address: '', isDefault: !addresses.length
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    saveAddress({ ...editing, ...data, isDefault: data.isDefault === 'on' });
    setEditing(null);
  }

  return (
    <>
      <section className="account-section">
        <div className="account-panel-heading">
          <h2>Address book</h2>
          {!editing && <button onClick={newAddress}><Plus size={16}/> Add address</button>}
        </div>
        <p className="account-description">Manage your saved delivery addresses.</p>
      </section>
      {editing && (
        <form key={editing.id || 'new'} className="account-panel account-form" onSubmit={handleSubmit}>
          <div className="account-panel-heading">
            <h2>{editing.id ? 'Edit address' : 'New address'}</h2>
            <button type="button" aria-label="Close form" onClick={() => setEditing(null)}><X size={20}/></button>
          </div>
          <div className="account-form-grid">
            <label>Full name<input name="fullName" defaultValue={editing.fullName} required/></label>
            <label>Mobile number
              <input name="phone" type="tel" defaultValue={editing.phone} pattern="(\+977[ ]?)?9[0-9]{9}" required/>
            </label>
            <label>Country<input value="Nepal" readOnly/></label>
            <label>Province
              <select name="province" defaultValue={editing.province} required>
                <option value="">Select province</option>
                {provinces.map(item => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label>District<input name="district" defaultValue={editing.district} required/></label>
            <label>Municipality / City<input name="city" defaultValue={editing.city} required/></label>
            <label>Ward number<input type="number" name="ward" min="1" max="35" defaultValue={editing.ward} required/></label>
            <label className="account-full-field">Street / Tole<input name="address" defaultValue={editing.address} required/></label>
          </div>
          <label className="account-checkbox">
            <input type="checkbox" name="isDefault" defaultChecked={editing.isDefault}/> Set as default address
          </label>
          <button className="account-primary" type="submit">SAVE ADDRESS</button>
        </form>
      )}
      {!addresses.length && !editing && (
        <div className="account-panel account-empty">
          <MapPin size={38} strokeWidth={1}/>
          <h2>No saved addresses</h2>
          <p>Add your delivery information for future orders.</p>
          <button className="account-primary" onClick={newAddress}>ADD ADDRESS</button>
        </div>
      )}
      <div className="account-address-grid">
        {addresses.map(item => (
          <article className="account-panel address-card" key={item.id}>
            <div className="account-panel-heading">
              <MapPin size={20}/>
              {item.isDefault && <span className="address-default">DEFAULT</span>}
            </div>
            <h3>{item.fullName}</h3>
            <p>{item.phone}</p>
            <p>{item.address}, Ward {item.ward}</p>
            <p>{item.city}, {item.district}</p>
            <p>{item.province}, Nepal</p>
            <div className="address-actions">
              <button onClick={() => setEditing(item)}><Pencil size={14}/> Edit</button>
              <button onClick={() => {
                if (window.confirm('Remove this address?')) removeAddress(item.id);
              }}><Trash2 size={14}/> Remove</button>
              {!item.isDefault && <button onClick={() => setDefaultAddress(item.id)}>Set default</button>}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

function Profile() {
  const { user } = useAuth();
  const [params] = useSearchParams();
  const tab = params.get('tab');
  const active = tab === 'details' ? 'Personal Details' : tab === 'addresses' ? 'Address Book' : 'Overview';

  if (!user) return <Navigate to="/login" replace/>;

  return (
    <section className="account-page">
      <header className="account-page-heading">
        <h1>My account</h1>
        <div className="account-breadcrumb"><Link to="/">Home</Link> / My account / {active}</div>
      </header>
      <div className="account-layout">
        <AccountSidebar active={active}/>
        <div className="account-content">
          {tab === 'details' ? <PersonalDetails/> : tab === 'addresses' ? <AddressBook/> : <Overview/>}
        </div>
      </div>
    </section>
  );
}

export default Profile;