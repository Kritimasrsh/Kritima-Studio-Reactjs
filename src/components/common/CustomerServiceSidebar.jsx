import { NavLink } from 'react-router-dom';

const links = [
  ['My orders', '/orders'],
  ['Shipping & delivery', '/shipping-returns#delivery'],
  ['Returns & refunds', '/shipping-returns#returns'],
  ['Payment methods', '/faqs#payment'],
  ['FAQs', '/faqs'],
  ['Contact us', '/contact']
];

function CustomerServiceSidebar() {
  return (
    <aside className="service-sidebar">
      <h3>Help & information</h3>
      <nav aria-label="Customer service">
        {links.map(([title, path]) => (
          <NavLink to={path} key={title} end>
            {title}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default CustomerServiceSidebar;