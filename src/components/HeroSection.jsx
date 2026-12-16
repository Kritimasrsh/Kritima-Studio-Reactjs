import { useRef } from 'react';
import { ArrowDownRight } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, useGSAP);

function HeroSection() {
  const heroRef = useRef(null);

  // Responsive animations
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add({
      desktop: '(min-width: 1025px)',
      mobile: '(max-width: 1024px)',
      reducedMotion: '(prefers-reduced-motion: reduce)'
    }, ({ conditions }) => {
      if (conditions.reducedMotion) return;

      // Entrance animation
      gsap.timeline({ defaults: { ease: 'power4.out' } })
        .from('.hero-model', { yPercent: 20, opacity: 0, scale: .9, duration: 1.5 })
        .from('.hero-word', { yPercent: 110, duration: 1.1, stagger: .12 }, '-=1.1')
        .from('.hero-detail', { y: 20, duration: .8, stagger: .06 }, '-=.6');

      // Desktop scroll animation
      if (!conditions.desktop) return;

      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: heroRef.current, start: 'top top', end: 'bottom top',
          scrub: 1, invalidateOnRefresh: true
        }
      })
        .to('.hero-image-frame', { y: -160, scale: 1.18 }, 0)
        .to('.heading-left', { xPercent: -20, y: -60 }, 0)
        .to('.heading-right', { xPercent: 20, y: -60 }, 0);
    });

    return () => mm.revert();
  }, { scope: heroRef });

  return (
    <section className="hero" ref={heroRef}>
      <div className="grid-line grid-line-left" />
      <div className="grid-line grid-line-right" />

      {/* Hero photograph */}
      <div className="hero-model-container">
        <div className="hero-image-frame">
          <img className="hero-model" src="/images/Kritima.png"
            alt="Kritima Studio fashion editorial" fetchPriority="high" />
        </div>
      </div>

      <div className="hero-layout">
        {/* Left content */}
        <div className="hero-left">
          <p className="campaign-label hero-detail">
            KRITIMA STUDIO <span>COLLECTION 2026</span>
          </p>

          <h1 className="hero-heading heading-left" aria-label="Wear your own way">
            <span className="word-mask"><span className="hero-word">wear</span></span>
            <span className="word-mask second-line"><span className="hero-word">- your</span></span>
          </h1>

          <div className="left-copy">
            <p className="fashion-label hero-detail">FASHION FOR EVERY EXPRESSION.</p>
            <div className="hero-description hero-detail">
              <span className="description-index">THE STUDIO PHILOSOPHY</span>
              <h3>Style is personal.</h3>
              <p>Thoughtfully curated collections. Timeless essentials and contemporary pieces for every occasion.</p>
            </div>
          </div>

          <div className="collection-label hero-detail"><p>Collection 2026</p></div>
        </div>

        <div className="hero-center" />

        {/* Right content */}
        <div className="hero-right">
          <p className="style-label hero-detail">THE ART OF<br />BEING YOURSELF.</p>

          <div className="hero-heading heading-right" aria-hidden="true">
            <span className="word-mask"><span className="hero-word">- own</span></span>
            <span className="word-mask second-line"><span className="hero-word">way</span></span>
          </div>

          <div className="right-copy">
            <div className="look-details hero-detail">
              <h3>Beyond the ordinary.</h3>
              <p>A new perspective on everyday style. Discover pieces that feel uniquely yours.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-bottom">
        <a href="#collections" className="scroll-indicator hero-detail">
          SCROLL TO EXPLORE <ArrowDownRight size={15} strokeWidth={1.5} />
        </a>
      </div>
    </section>
  );
}

export default HeroSection;