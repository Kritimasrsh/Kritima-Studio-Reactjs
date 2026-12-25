import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { products } from '../../data/products';
import './SearchPanel.css';

function SearchPanel() {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(false);
  const containerRef = useRef(null);
  const inputRef = useRef(null);
  const keyword = query.trim().toLowerCase();

  const results = keyword ? products.filter(product => {
    const name = product.name.toLowerCase();
    return name.startsWith(keyword) ||
      name.split(' ').some(word => word.startsWith(keyword));
  }) : [];

  function closeSearch() {
    setActive(false);
    setQuery('');
  }

  function openSearch() {
    setActive(true);
    requestAnimationFrame(() => inputRef.current?.focus());
  }

  useEffect(() => {
    function handleClick(e) {
      if (!containerRef.current?.contains(e.target)) closeSearch();
    }

    function handleKey(e) {
      if (e.key === 'Escape') closeSearch();
    }

    document.addEventListener('pointerdown', handleClick);
    document.addEventListener('keydown', handleKey);

    return () => {
      document.removeEventListener('pointerdown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  return (
    <div className={`nav-search ${active ? 'search-active' : ''}`} ref={containerRef}>
      <div className="nav-search-field">
        <button className="nav-search-trigger" onClick={openSearch}
          aria-label="Search products" aria-expanded={active}>
          <Search size={19} strokeWidth={1.5}/>
        </button>

        <input ref={inputRef}
          type="search"
          placeholder="Search products"
          value={query}
          onFocus={() => setActive(true)}
          onChange={e => setQuery(e.target.value)}
          aria-label="Search products"
          autoComplete="off"/>

        {query && (
          <button className="nav-search-clear" onClick={() => {
            setQuery('');
            inputRef.current?.focus();
          }} aria-label="Clear search">
            <X size={14}/>
          </button>
        )}
      </div>

      {active && keyword && (
        <div className="nav-search-results">
          {results.length ? results.map(product => (
            <Link key={product.id}
              to={`/product/${product.id}`}
              onClick={closeSearch}>
              {product.name}
            </Link>
          )) : (
            <p>No products found.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default SearchPanel;