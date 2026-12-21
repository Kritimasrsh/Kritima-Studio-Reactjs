import { Link, useLocation } from 'react-router-dom';
import { categories } from '../../data/categories';

function CategoryNav() {
  const { pathname, search } = useLocation();
  const active = new URLSearchParams(search).get('category');

  return (
    <nav className="category-nav" aria-label="Product categories">
      {categories.map(([name, slug]) => {
        const selected = pathname === '/shop' && active === slug;

        return (
          <Link
            key={slug}
            to={`/shop?category=${slug}`}
            className={`${selected ? 'active' : ''} ${slug === 'sale' ? 'sale' : ''}`}
            aria-current={selected ? 'page' : undefined}
          >
            {name}
          </Link>
        );
      })}
    </nav>
  );
}

export default CategoryNav;