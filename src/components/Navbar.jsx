import { useState, useRef, useEffect } from 'react';
import {
  Menu,
  X,
  Search,
  ShoppingBag,
  UserRound
} from 'lucide-react';
import gsap from 'gsap';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navbarRef = useRef(null);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  const timelineRef = useRef(null);

  // Product categories

  const categories = [
    { name: 'New Arrivals', slug: 'new-arrivals' },
    { name: 'Tops & Shirts', slug: 'tops-shirts' },
    { name: 'Bottoms', slug: 'bottoms' },
    { name: 'Dresses', slug: 'dresses' },
    { name: 'Outerwear', slug: 'outerwear' },
    { name: 'Footwear', slug: 'footwear' },
    { name: 'Accessories', slug: 'accessories' },
    { name: 'Sale', slug: 'sale' }
  ];

  // Company links

  const companyLinks = [
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' }
  ];

  // Account links

  const accountLinks = [
    { name: 'My Profile', href: '/profile' },
    { name: 'My Orders', href: '/orders' },
    { name: 'Wishlist', href: '/wishlist' }
  ];

  // Customer care links

  const customerLinks = [
    { name: 'Shipping & Returns', href: '/shipping-returns' },
    { name: 'FAQs', href: '/faqs' }
  ];

  // Menu animation

  useEffect(() => {
    const ctx = gsap.context(() => {

      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      gsap.set(menuRef.current, {
        autoAlpha: 0,
        y: reducedMotion ? 0 : -20
      });

      gsap.set('.menu-animate', {
        opacity: 0,
        y: reducedMotion ? 0 : 18
      });

      timelineRef.current = gsap.timeline({
        paused: true
      });

      timelineRef.current
        .to(menuRef.current, {
          autoAlpha: 1,
          y: 0,
          duration: reducedMotion ? 0 : 0.35,
          ease: 'power3.out'
        })
        .to('.menu-animate', {
          opacity: 1,
          y: 0,
          duration: reducedMotion ? 0 : 0.45,
          stagger: reducedMotion ? 0 : 0.035,
          ease: 'power3.out'
        }, reducedMotion ? '>' : '-=0.15');

    }, navbarRef);

    return () => ctx.revert();
  }, []);

  // Open and close animation

  useEffect(() => {
    if (menuOpen) {
      timelineRef.current?.play();
    } else {
      timelineRef.current?.reverse();
    }
  }, [menuOpen]);

  // Close menu outside the navbar

  useEffect(() => {
    if (!menuOpen) return;

    const handleOutsideClick = (event) => {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener(
      'pointerdown',
      handleOutsideClick
    );

    document.addEventListener(
      'keydown',
      handleEscape
    );

    return () => {
      document.removeEventListener(
        'pointerdown',
        handleOutsideClick
      );

      document.removeEventListener(
        'keydown',
        handleEscape
      );
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar" ref={navbarRef}>

      {/* Hamburger menu */}

      <div className="nav-left">
        <button
          ref={buttonRef}
          type="button"
          className={`nav-icon menu-button ${
            menuOpen ? 'menu-active' : ''
          }`}
          onClick={() => setMenuOpen(prev => !prev)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="category-menu"
        >
          {menuOpen ? (
            <X size={22} strokeWidth={1.5} />
          ) : (
            <Menu size={22} strokeWidth={1.5} />
          )}
        </button>
      </div>

      {/* Brand logo */}

      <a
        href="/"
        className="brand-logo"
        onClick={closeMenu}
      >
        KRITIMA STUDIO
      </a>

      {/* Navbar actions */}

      <div className="nav-actions">

        <button
          type="button"
          className="nav-icon"
          aria-label="Search"
          onClick={closeMenu}
        >
          <Search size={21} strokeWidth={1.5} />
        </button>

        <button
          type="button"
          className="nav-icon"
          aria-label="Shopping bag"
          onClick={closeMenu}
        >
          <ShoppingBag size={21} strokeWidth={1.5} />
        </button>

        <a
          href="/profile"
          className="nav-icon"
          aria-label="My profile"
          onClick={closeMenu}
        >
          <UserRound size={21} strokeWidth={1.5} />
        </a>

      </div>

      {/* Dropdown menu */}

      <nav
        id="category-menu"
        className="category-menu"
        ref={menuRef}
        aria-label="Main navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >

        <div className="menu-content">

          {/* Product categories */}

          <div className="menu-left">

            <p className="menu-heading menu-animate">
              SHOP THE COLLECTIONS.
            </p>

            <div className="menu-categories">

              {categories.map(category => (
                <a
                  key={category.slug}
                  href="#collections"
                  className="menu-category menu-animate"
                  onClick={closeMenu}
                >
                  {category.name}
                </a>
              ))}

            </div>

          </div>

          {/* Company and account navigation */}

          <div className="menu-right">

            <div className="menu-link-group">

              <p className="menu-heading menu-animate">
                DISCOVER KRITIMA STUDIO.
              </p>

              {companyLinks.map(link => (
                <a
                  key={link.name}
                  href={link.href}
                  className="menu-secondary-link menu-animate"
                  onClick={closeMenu}
                >
                  {link.name}
                </a>
              ))}

            </div>

            {/* Account */}

            <div className="menu-link-group account-group">

              <p className="menu-heading menu-animate">
                YOUR ACCOUNT
              </p>

              {accountLinks.map(link => (
                <a
                  key={link.name}
                  href={link.href}
                  className="menu-secondary-link menu-animate"
                  onClick={closeMenu}
                >
                  {link.name}
                </a>
              ))}

            </div>

            {/* Customer care */}

            <div className="menu-link-group account-group">

              <p className="menu-heading menu-animate">
                CUSTOMER CARE
              </p>

              {customerLinks.map(link => (
                <a
                  key={link.name}
                  href={link.href}
                  className="menu-secondary-link menu-animate"
                  onClick={closeMenu}
                >
                  {link.name}
                </a>
              ))}

            </div>

          </div>

        </div>

        {/* Menu footer */}

        <div className="menu-footer menu-animate">

          <p>FASHION FOR EVERY EXPRESSIONS.</p>

          <span>© 2026 KRITIMA STUDIO</span>

        </div>

      </nav>

    </header>
  );
}

export default Navbar;