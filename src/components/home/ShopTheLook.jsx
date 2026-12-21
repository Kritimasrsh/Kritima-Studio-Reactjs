import { useState } from 'react';
import { products } from '../../data/products';
import ProductCard from '../common/ProductCard';
import '../../pages/Shop.css';
import './ShopTheLook.css';
//Style collections
const collections = [
  {
    name: 'Everyday',
    title: 'Everyday essentials.',
    description: 'Simple pieces for effortless everyday styling.',
    image: '/images/everyday.jpg',
    products: [3, 4, 9, 10]
  },
  {
    name: 'Streetwear',
    title: 'Beyond the streets.',
    description: 'Relaxed silhouettes with a confident attitude.',
    image: '/images/streetwear.jpg',
    products: [5, 22, 2, 10]
  },
  {
    name: 'Elegant',
    title: 'Effortless elegance.',
    description: 'Timeless pieces for a refined wardrobe.',
    image: '/images/elegant.jpg',
    products: [27, 1, 9, 10]
  }
];

function ShopTheLook() {
  const [active, setActive] = useState(0);
  const collection = collections[active];
  const selectedProducts = collection.products.map(id => products.find(product => product.id === id)).filter(Boolean);

  return (
    <section className="style-edit">
      <div className="style-heading">
        <p>CURATED BY KRITIMA STUDIO</p>
        <h2>The style edit.</h2>
      </div>
      {/*Collection tabs*/}
      <div className="style-tabs">
        {collections.map((item, index) => (
          <button key={item.name} className={active === index ? 'active' : ''} onClick={() => setActive(index)} aria-pressed={active === index}>
            {item.name}
          </button>
        ))}
      </div>
      {/*Selected collection*/}
      <div className="style-layout" key={collection.name}>
        <div className="style-image">
          <img src={collection.image} alt={`${collection.name} fashion collection`} loading="lazy"/>
          <span>KRITIMA STUDIO / 0{active + 1}</span>
        </div>
        <div className="style-content">
          <div className="style-intro">
            <h3>{collection.title}</h3>
            <p>{collection.description}</p>
          </div>
          <div className="style-products">
            {selectedProducts.map(product => (
              <ProductCard key={product.id} product={product}/>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
export default ShopTheLook;