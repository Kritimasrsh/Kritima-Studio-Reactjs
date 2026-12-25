import { useRef } from 'react';
import { ArrowDownRight } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './HeroSection.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

function RevealText({ lines, className }) {
  return (
    <p className={className}>
      {lines.map(line => (
        <span className="studio-text-mask" key={line}>
          <span className="studio-text">{line}</span>
        </span>
      ))}
    </p>
  );
}

function HeroSection() {
  const heroRef = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const animation = gsap.timeline()
        .fromTo('.studio-word', { yPercent: 110 }, {
          yPercent: 0, duration: 2, stagger: .2, ease: 'power3.out'
        })
        .fromTo('.studio-text', { yPercent: 110 }, {
          yPercent: 0, duration: 1.3, stagger: .08, ease: 'power3.out'
        }, .2);

      ScrollTrigger.create({
        trigger: heroRef.current,
        start: 'top top',
        end: 'clamp(bottom 65%)',
        onEnterBack: () => animation.restart()
      });
    });

    return () => mm.revert();
  }, { scope: heroRef });

  return (
    <section className="studio-hero" ref={heroRef}>
      <div className="studio-grid" aria-hidden="true">
        {[4.5, 31, 69, 95.5].map(position =>
          <span key={position} style={{ left: `${position}%` }}/>
        )}
      </div>

      <div className="studio-panel studio-left">
        <RevealText className="studio-label"
          lines={['KRITIMA STUDIO', 'COLLECTION 2026']}/>

        <h1 className="studio-heading" aria-label="Wear your own way">
          <span className="studio-mask"><span className="studio-word">wear</span></span>
          <span className="studio-mask"><span className="studio-word"> -your</span></span>
        </h1>

        <RevealText className="studio-caption"
          lines={['FASHION FOR', 'EVERY EXPRESSION.']}/>
      </div>

      <div className="studio-model">
        <img src="/images/Kritima.png"
          alt="Kritima Studio fashion editorial" fetchPriority="high"/>
      </div>

      <div className="studio-panel studio-right">
        <RevealText className="studio-label"
          lines={['THE ART OF', 'BEING YOURSELF.']}/>

        <div className="studio-heading" aria-hidden="true">
          <span className="studio-mask"><span className="studio-word"> -own</span></span>
          <span className="studio-mask"><span className="studio-word">way</span></span>
        </div>

        <RevealText className="studio-caption"
          lines={['BEYOND', 'THE ORDINARY.']}/>
      </div>

      <a href="#collections" className="studio-scroll">
        <span className="studio-text-mask">
          <span className="studio-text">SCROLL TO EXPLORE</span>
        </span>
        <ArrowDownRight size={17} strokeWidth={1.5}/>
      </a>
    </section>
  );
}

export default HeroSection;