import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { products } from '../../data/products';
import ProductCard from '../common/ProductCard';
import '../../pages/Shop.css';
import './NewArrivals.css';

function NewArrivals() {
  const newArrivals = products.filter(product => product.isNew).slice(0, 5);
  return (
    <section className="new-arrivals" id="collections">
      <div className="arrivals-heading">
        <div>
          <p>THE LATEST EDIT / 2026</p>
          <h2>New arrivals.</h2>
        </div>
        <Link to="/shop?category=new-arrivals" className="arrivals-link">
          VIEW ALL <ArrowUpRight size={18}/>
        </Link>
      </div>
      <div className="arrivals-grid">
        {newArrivals.map(product => (
          <ProductCard key={product.id} product={product}/>
        ))}
      </div>
    </section>
  );
}
export default NewArrivals;