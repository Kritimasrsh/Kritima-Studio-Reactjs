import { useState, useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { products } from '../../data/products';
import ProductCard from '../common/ProductCard';
import '../../pages/Shop.css';
import './ShopTheLook.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const collections = [
  {
    name: 'Streetwear',
    title: 'Beyond the streets.',
    description: 'Relaxed silhouettes with a confident attitude.',
    image: '/images/streetwear.jpg',
    products: [5, 22, 2, 8, 16, 10]
  },
  {
    name: 'Everyday',
    title: 'Everyday essentials.',
    description: 'Simple pieces for effortless everyday styling.',
    image: '/images/everyday.jpg',
    products: [3, 4, 9, 13, 12, 10]
  },
  {
    name: 'Elegant',
    title: 'Effortless elegance.',
    description: 'Timeless pieces for a refined wardrobe.',
    image: '/images/elegant.jpg',
    products: [27, 1, 9, 34, 23, 10]
  }
];

const pageSize = 3;

function ShopTheLook() {
  const [active, setActive] = useState(0);
  const [page, setPage] = useState(0);
  const sectionRef = useRef(null);
  const collection = collections[active];

  const selectedProducts = collection.products
    .map(id => products.find(product => product.id === id))
    .filter(Boolean);

  const totalPages = Math.ceil(selectedProducts.length / pageSize);
  const offset = page * pageSize;
  const visibleProducts = selectedProducts.slice(offset, offset + pageSize);

  function changeCollection(index) {
    setActive(index);
    setPage(0);
  }

  //Heading animation
  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.fromTo('.style-header',
      { opacity: 0, y: 25 },
      {
        opacity: 1, y: 0, duration: .85, ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current.querySelector('.style-header'),
          start: 'top 90%',
          end: 'bottom 10%',
          toggleActions: 'restart none restart none'
        }
      }
    );
  }, { scope: sectionRef });

  //Collection animation
  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current.querySelector('.style-layout'),
        start: 'top 85%',
        end: 'bottom 15%',
        toggleActions: 'restart none restart none'
      }
    })
      .fromTo('.style-image img',
        { opacity: 0, scale: 1.08 },
        { opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out' }
      )
      .fromTo('.style-intro > *',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: .7, stagger: .1, ease: 'power3.out' },
        '<.2'
      );
  }, { scope: sectionRef, dependencies: [active], revertOnUpdate: true });

  //Product animation
  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.fromTo('.style-product-item',
      { opacity: 0, y: 25 },
      {
        opacity: 1, y: 0, duration: .7, stagger: .12, ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current.querySelector('.style-products'),
          start: 'top 95%',
          end: 'bottom 5%',
          toggleActions: 'restart none restart none'
        }
      }
    );
  }, { scope: sectionRef, dependencies: [active, page], revertOnUpdate: true });

  return (
    <section className="style-edit" ref={sectionRef}>
      <div className="style-header">
        <div className="style-heading">
          <p>CURATED BY KRITIMA STUDIO</p>
          <h2>The style edit.</h2>
        </div>

        <div className="style-tabs">
          {collections.map((item, index) => (
            <button key={item.name}
              className={active === index ? 'active' : ''}
              onClick={() => changeCollection(index)}
              aria-pressed={active === index}>
              {item.name}
            </button>
          ))}
        </div>
      </div>

      <div className="style-layout" key={collection.name}>
        <div className="style-editorial">
          <div className="style-image">
            <img src={collection.image}
              alt={`${collection.name} fashion collection`} loading="lazy"/>
          </div>
          <div className="style-image-caption">
            <span>KRITIMA STUDIO</span>
            <span>0{active + 1} / 03</span>
          </div>
        </div>

        <div className="style-content">
          <div className="style-intro">
            <span>THE {collection.name.toUpperCase()} COLLECTION</span>
            <h3>{collection.title}</h3>
            <p>{collection.description}</p>
          </div>

          <div className="style-products">
            {visibleProducts.map(product => (
              <div className="style-product-item" key={product.id}>
                <ProductCard product={product}/>
              </div>
            ))}
          </div>

          <div className="style-footer">
            <span className="style-product-count">
              {offset + 1}–{offset + visibleProducts.length} OF {selectedProducts.length} PIECES
            </span>

            <div className="style-navigation">
              <button onClick={() => setPage(prev => Math.max(0, prev - 1))}
                disabled={page === 0} aria-label="Previous products">
                <ArrowLeft size={16} strokeWidth={1.5}/>
              </button>

              <button onClick={() => setPage(prev => Math.min(totalPages - 1, prev + 1))}
                disabled={page >= totalPages - 1} aria-label="Next products">
                <ArrowRight size={16} strokeWidth={1.5}/>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ShopTheLook;