import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Footer from '../components/layout/Footer';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

//Brand approach
const values = [
  { title: 'Versatility', text: 'Pieces that transition naturally between different occasions.' },
  { title: 'Considered selection', text: 'A balanced collection of everyday essentials and statement pieces.' },
  { title: 'Accessible shopping', text: 'Clear product information and a straightforward shopping experience.' }
];

//Collection categories
const collections = [
  { title: 'The everyday pieces', image: '/images/everyday.jpg', category: 'tops-shirts' },
  { title: 'The statement pieces', image: '/images/elegant.jpg', category: 'outerwear' },
  { title: 'The finishing touches', image: '/images/bag.jpg', category: 'accessories' }
];

//Shopping features
const features = [
  ['Discover curated outfits', '/#style-edit'],
  ['Find your personal style', '/#style-finder'],
  ['Delivery across Nepal', '/shipping-returns'],
  ['Cash on delivery', '/faqs']
];

function About() {
  const aboutRef = useRef(null);

  //Scroll animation
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('.about-reveal').forEach(section => {
        gsap.from(section, {
          y: 35, opacity: 0, duration: .9, ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 92%', once: true }
        });
      });
    });
    return () => mm.revert();
  }, { scope: aboutRef });

  return (
    <>
      <div className="about-page" ref={aboutRef}>
        {/*Hero*/}
        <section className="about-hero">
          <div className="about-top">
            <span>ABOUT THE STUDIO</span>
            <span>NEPAL / 2026</span>
          </div>
          <div className="about-hero-grid">
            <div className="about-intro about-reveal">
              <h1>Getting dressed should be the easy part.</h1>
              <div className="about-intro-text">
                <p>Kritima Studio is an online fashion destination bringing together contemporary clothing, everyday essentials and accessories in one thoughtfully organized collection.</p>
                <p>From relaxed mornings to busy workdays and evenings out, we believe a good wardrobe should work around your life.</p>
              </div>
              <span className="about-label">INTRODUCING KRITIMA STUDIO</span>
            </div>
            <div className="about-hero-image">
              <img src="/images/about-hero.jpg" alt="A curated collection of contemporary clothing"/>
            </div>
          </div>
        </section>

        {/*Our approach*/}
        <section className="about-approach about-reveal">
          <span className="about-label">01 / OUR APPROACH</span>
          <h2>A wardrobe that works together.</h2>
          <div className="about-values">
            {values.map((item, index) => (
              <article key={item.title}>
                <span className="about-number">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/*Collections*/}
        <section className="about-collection about-reveal">
          <div className="about-section-heading">
            <div>
              <span className="about-label">02 / INSIDE THE COLLECTION</span>
              <h2>The wardrobe.</h2>
            </div>
            <Link to="/shop">EXPLORE ALL <ArrowUpRight size={17}/></Link>
          </div>
          <div className="about-collection-grid">
            {collections.map(item => (
              <Link to={`/shop?category=${item.category}`} key={item.title} className="about-collection-card">
                <div className="about-collection-image">
                  <img src={item.image} alt={item.title} loading="lazy"/>
                </div>
                <div className="about-collection-title">
                  <h3>{item.title}</h3>
                  <ArrowUpRight size={19}/>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/*Shopping experience*/}
        <section className="about-experience about-reveal">
          <div>
            <span className="about-label">03 / MADE FOR YOUR EVERYDAY</span>
            <h2>Shopping, simplified.</h2>
            <p>Discover coordinated outfits, explore your style preferences and save your favorite pieces for another day.</p>
          </div>
          <div className="about-feature-links">
            {features.map(([title, path]) => (
              <Link to={path} key={title}>
                {title}<ArrowUpRight size={19}/>
              </Link>
            ))}
          </div>
        </section>

        {/*Contact*/}
        <section className="about-contact about-reveal">
          <div>
            <span className="about-label">LET'S CONNECT</span>
            <h2>Good to meet you.</h2>
            <p>Questions, ideas or feedback? We'd love to hear from you.</p>
          </div>
          <Link to="/contact">CONTACT US <ArrowUpRight size={18}/></Link>
        </section>
      </div>
      <Footer/>
    </>
  );
}

export default About;