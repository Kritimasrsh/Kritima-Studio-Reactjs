import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, ArrowLeft } from 'lucide-react';
import { products } from '../data/products';
import { categories } from '../data/categories';
import ProductCard from '../components/common/ProductCard';
import './Shop.css';

function Shop() {
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('default');
  console.log('Total products:', products.length);
  console.log('Tops:', products.filter(p => p.category === 'tops-shirts'));
  console.log('Bottoms:', products.filter(p => p.category === 'bottoms'));
  console.log('Dresses:', products.filter(p => p.category === 'dresses'));
  console.log('Outerwear:', products.filter(p => p.category === 'outerwear'));
  console.log('Accessories:', products.filter(p => p.category === 'accessories'));
  console.log('Footwear:', products.filter(p => p.category === 'footwear'));

  const category = params.get('category') || 'all';
  const title = category === 'all' ? 'All Products'
    : categories.find(([, slug]) => slug === category)?.[0] || 'Collection';

  // Filter and sort products
  const filtered = useMemo(() => {
    const result = products.filter(p =>
      (category === 'all' ||
        (category === 'new-arrivals' && p.isNew) ||
        (category === 'sale' && p.onSale) ||
        p.category === category) &&
      p.name.toLowerCase().includes(search.trim().toLowerCase())
    );

    if (sort === 'low') result.sort((a, b) => a.price - b.price);
    if (sort === 'high') result.sort((a, b) => b.price - a.price);

    return result;
  }, [category, search, sort]);

  // Reset filters
  const reset = () => {
    setSearch('');
    setSort('default');
    setParams({});
  };

  return (
    <section className="shop">

      {/* Back to homepage */}
      <div className="shop-navigation">
        <Link to="/" className="back-home">
          <ArrowLeft size={16} strokeWidth={1.5} />
          Back to homepage
        </Link>
      </div>

      {/* Collection heading */}
      <div className="shop-heading">
        <p>THE COLLECTION / 2026</p>
        <h1>{title}</h1>
        <span>Considered pieces. Individual expression.</span>
      </div>

      {/* Search and sorting */}
      <div className="shop-toolbar">
        <span>
          {filtered.length} {filtered.length === 1 ? 'Product' : 'Products'}
        </span>

        <div className="shop-controls">
          <div className="shop-search">
            <Search size={16} strokeWidth={1.5} />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search products"
              aria-label="Search products"
            />
          </div>

          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            aria-label="Sort products"
          >
            <option value="default">Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product catalogue */}
      <div className="product-grid">
        {filtered.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Empty state */}
      {!filtered.length && (
        <div className="empty-products">
          <h2>No products found.</h2>
          <p>Discover something different.</p>
          <button onClick={reset}>View all products</button>
        </div>
      )}
    </section>
  );
}

export default Shop;