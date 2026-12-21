import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowUp } from 'lucide-react';
import './Footer.css';

//Footer navigation
const footerGroups = [
  {
    title: 'EXPLORE',
    links: [
      ['New Arrivals', '/shop?category=new-arrivals'],
      ['Shop All', '/shop'],
      ['About Us', '/about'],
      ['Sale', '/shop?category=sale']
    ]
  },
  {
    title: 'YOUR ACCOUNT',
    links: [
      ['My Profile', '/profile'],
      ['My Orders', '/orders'],
      ['Wishlist', '/wishlist'],
      ['Shopping Bag', '/cart']
    ]
  },
  {
    title: 'CUSTOMER CARE',
    links: [
      ['Contact Us', '/contact'],
      ['Shipping & Returns', '/shipping-returns'],
      ['FAQs', '/faqs']
    ]
  }
];

function Footer() {
  //Back to top
  function scrollToTop() {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' });
  }

  return (
    <footer className="studio-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link to="/">KRITIMA STUDIO.</Link>
          <p>Considered fashion.<br/>Individual expression.</p>
          <Link to="/contact" className="footer-contact">
            GET IN TOUCH <ArrowUpRight size={14}/>
          </Link>
        </div>
        {footerGroups.map(group => (
          <div className="footer-group" key={group.title}>
            <h3>{group.title}</h3>
            {group.links.map(([label, path]) => (
              <Link key={path} to={path}>{label}</Link>
            ))}
          </div>
        ))}
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Kritima Studio. All rights reserved.</p>
        <span>NEPAL / NPR</span>
        <button onClick={scrollToTop}>BACK TO TOP <ArrowUp size={14}/></button>
      </div>
      <div className="footer-wordmark" aria-hidden="true">KRITIMA STUDIO.</div>
    </footer>
  );
}
export default Footer;