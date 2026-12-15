import { useRef } from 'react';
import { ArrowRight, ArrowDownRight } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

function HeroSection() {
  const heroRef = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({
        defaults: {
          ease: 'power3.out'
        }
      });

      // Entrance animation

      tl.from('.hero-model', {
        opacity: 0,
        y: 80,
        scale: 1.06,
        duration: 1.5
      })
      .from('.hero-word', {
        yPercent: 120,
        duration: 1.2,
        stagger: 0.12
      }, '-=1.1')
      .from('.hero-detail', {
        opacity: 0,
        y: 25,
        duration: 0.9,
        stagger: 0.08
      }, '-=0.8');

      // Scroll animation

      const scrollTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5
        }
      });

      scrollTimeline
        .to('.hero-model', {
          y: -90,
          scale: 1.12,
          ease: 'none'
        }, 0)
        .to('.heading-left', {
          x: -90,
          y: -35,
          ease: 'none'
        }, 0)
        .to('.heading-right', {
          x: 90,
          y: -35,
          ease: 'none'
        }, 0)
        .to('.left-copy', {
          y: -35,
          ease: 'none'
        }, 0)
        .to('.right-copy', {
          y: -65,
          ease: 'none'
        }, 0)
        .to('.hero-bottom', {
          opacity: 0,
          ease: 'none'
        }, 0);
    });

    return () => mm.revert();
  }, { scope: heroRef });

  return (
    <section className="hero" ref={heroRef}>

      <div className="grid-line grid-line-left" />
      <div className="grid-line grid-line-right" />

      <div className="hero-model-container">
        <div className="hero-image-frame">
          <img
            className="hero-model"
            src="/images/Kritima.png"
            alt="Kritima Studio fashion editorial"
            fetchPriority="high"
          />
        </div>
      </div>

      <div className="hero-layout">

        <div className="hero-left">

          <div className="campaign-label hero-detail">
            KRITIMA STUDIO
            <span>COLLECTION 2026</span>
          </div>

          <h1
            className="hero-heading heading-left"
            aria-label="Wear your own way"
          >
            <span className="word-mask">
              <span className="hero-word">wear</span>
            </span>

            <span className="word-mask second-line">
              <span className="hero-word">your</span>
            </span>
          </h1>

          <div className="left-copy">

            <div className="fashion-label hero-detail">
              FASHION FOR EVERY EXPRESSION.
            </div>

            <div className="hero-description hero-detail">
              <span className="description-index">
                THE STUDIO PHILOSOPHY
              </span>

              <h3>Style is personal.</h3>

              <p>
                Thoughtfully curated collections.
                Timeless essentials and contemporary
                pieces for every occasion.
              </p>
            </div>

          </div>

          <div className="collection-label hero-detail">
            <span>Edition 01</span>
            <p>Collection 2026</p>
          </div>

        </div>

        <div className="hero-center" />

        <div className="hero-right">

          <div className="style-label hero-detail">
            THE ART OF
            <br />
            BEING YOURSELF.
          </div>

          <div
            className="hero-heading heading-right"
            aria-hidden="true"
          >
            <span className="word-mask">
              <span className="hero-word">own</span>
            </span>

            <span className="word-mask second-line">
              <span className="hero-word">way.</span>
            </span>
          </div>

          <div className="right-copy">

            <a
              href="#collections"
              className="hero-discover hero-detail"
            >
              <span>Explore collection</span>

              <span className="discover-icon">
                <ArrowRight size={21} strokeWidth={1.5} />
              </span>
            </a>

            <div className="look-details hero-detail">
              <span>THE STUDIO EDIT / 01</span>

              <h3>Beyond the ordinary.</h3>

              <p>
                A new perspective on everyday style.
                Discover pieces that feel uniquely yours.
              </p>
            </div>

          </div>

          <div className="hero-stat hero-detail">
            <span>01</span>
            <p>STYLE WITHOUT BOUNDARIES</p>
          </div>

        </div>

      </div>

      <div className="hero-bottom">
        <a
          href="#collections"
          className="scroll-indicator hero-detail"
        >
          SCROLL TO EXPLORE
          <ArrowDownRight size={15} />
        </a>
      </div>

    </section>
  );
}

export default HeroSection;