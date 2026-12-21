import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search, ShoppingBag, UserRound } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import gsap from 'gsap';

const menuLinks = [
  ['Home', '/'],
  ['Shop All', '/shop'],
  ['About Us', '/about'],
  ['Contact', '/contact']
];

const groups = [
  {
    title: 'YOUR ACCOUNT',
    links: [
      ['My Profile', '/profile'],
      ['My Orders', '/orders'],
      ['Wishlist', '/wishlist']
    ]
  },
  {
    title: 'CUSTOMER CARE',
    links: [
      ['Shipping & Returns', '/shipping-returns'],
      ['FAQs', '/faqs']
    ]
  }
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navbarRef = useRef(null);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  const timelineRef = useRef(null);
  const location = useLocation();

  // Global shopping bag and wishlist
  const { cartCount } = useCart();
  const { wishlist } = useWishlist();

  const closeMenu = () => setMenuOpen(false);

  // Menu animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      gsap.set(menuRef.current, { autoAlpha: 0, y: -15 });
      gsap.set('.menu-animate', { opacity: 0, y: 15 });

      timelineRef.current = gsap.timeline({ paused: true })
        .to(menuRef.current, {
          autoAlpha: 1, y: 0, duration: reduced ? 0 : .35
        })
        .to('.menu-animate', {
          opacity: 1, y: 0,
          duration: reduced ? 0 : .4,
          stagger: reduced ? 0 : .035
        }, '<');
    }, navbarRef);

    return () => ctx.revert();
  }, []);

  // Toggle animation
  useEffect(() => {
    menuOpen
      ? timelineRef.current?.play()
      : timelineRef.current?.reverse();
  }, [menuOpen]);

  // Close after navigation
  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  // Outside click and Escape
  useEffect(() => {
    if (!menuOpen) return;

    const click = e => {
      if (!navbarRef.current?.contains(e.target)) closeMenu();
    };

    const key = e => {
      if (e.key === 'Escape') {
        closeMenu();
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', click);
    document.addEventListener('keydown', key);

    return () => {
      document.removeEventListener('pointerdown', click);
      document.removeEventListener('keydown', key);
    };
  }, [menuOpen]);

  return (
    <header className="navbar" ref={navbarRef}>
      <div className="nav-left">
        <button
          ref={buttonRef}
          className={`nav-icon menu-button ${menuOpen ? 'menu-active' : ''}`}
          onClick={() => setMenuOpen(prev => !prev)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="category-menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <Link to="/" className="brand-logo" onClick={closeMenu}>
        KRITIMA STUDIO
      </Link>

      <div className="nav-actions">
        <Link to="/shop" className="nav-icon"
          aria-label="Search" onClick={closeMenu}>
          <Search size={21} strokeWidth={1.5} />
        </Link>

        {/* Shopping bag counter */}
        <Link to="/cart" className="nav-icon bag-icon"
          aria-label={`Shopping bag, ${cartCount} items`}
          onClick={closeMenu}>
          <ShoppingBag size={21} strokeWidth={1.5} />

          {cartCount > 0 && (
            <span className="bag-count" aria-hidden="true">
              {cartCount > 99 ? '99+' : cartCount}
            </span>
          )}
        </Link>

        <Link to="/profile" className="nav-icon"
          aria-label="My profile" onClick={closeMenu}>
          <UserRound size={21} strokeWidth={1.5} />
        </Link>
      </div>

      <nav
        id="category-menu"
        className="category-menu"
        ref={menuRef}
        aria-label="Main navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="menu-content">
          <div className="menu-left">
            <p className="menu-heading menu-animate">
              DISCOVER KRITIMA STUDIO.
            </p>

            <div className="menu-categories">
              {menuLinks.map(([name, path]) => (
                <Link key={path} to={path}
                  className="menu-category menu-animate"
                  onClick={closeMenu}>
                  {name}
                </Link>
              ))}
            </div>
          </div>

          <div className="menu-right">
            {groups.map(({ title, links }, index) => (
              <div key={title}
                className={`menu-link-group ${index ? 'account-group' : ''}`}>
                <p className="menu-heading menu-animate">{title}</p>

                {links.map(([name, path]) => (
                  <Link key={path} to={path}
                    className="menu-secondary-link menu-animate"
                    onClick={closeMenu}>
                    {name}

                    {/* Wishlist counter */}
                    {path === '/wishlist' && wishlist.length > 0 && (
                      <span className="menu-count">
                        ({wishlist.length})
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="menu-footer menu-animate">
          <p>FASHION FOR EVERY EXPRESSION.</p>
          <span>© 2026 KRITIMA STUDIO</span>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;