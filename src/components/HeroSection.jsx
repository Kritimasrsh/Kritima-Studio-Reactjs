import { useRef } from 'react';
import { ArrowDownRight } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './HeroSection.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

function HeroSection() {
  const heroRef = useRef(null);

  //Headline animation
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const animation = gsap.fromTo('.studio-word', { yPercent: 110 },
        { yPercent: 0, duration: 2, stagger: .2, ease: 'power3.out' });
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
      {/*Grid*/}
      <div className="studio-grid" aria-hidden="true">
        {[4.5, 31, 69, 95.5].map(position =>
          <span key={position} style={{ left: `${position}%` }}/>)}
      </div>
      {/*Left panel*/}
      <div className="studio-panel studio-left">
        <span className="studio-cross" aria-hidden="true">‎ . ݁⋆ ۶ৎ ݁˖ . ݁</span>
        <p className="studio-label">KRITIMA STUDIO<br/>COLLECTION 2026</p>
        <span className="studio-rule"/>
        <h1 className="studio-heading" aria-label="Wear your own way">
          <span className="studio-mask"><span className="studio-word">wear</span></span>
          <span className="studio-mask"><span className="studio-word">- your</span></span>
        </h1>
        <p className="studio-caption">FASHION FOR<br/>EVERY EXPRESSION.</p>
        <span className="studio-cross studio-cross-bottom" aria-hidden="true">── ⋆⋅𖤓⋅⋆ ──</span>
        
      </div>
      {/*Model*/}
      <div className="studio-model">
        <img src="/images/Kritima.png" alt="Kritima Studio fashion editorial" fetchPriority="high"/>
      </div>
      {/*Right panel*/}
      <div className="studio-panel studio-right">
        <span className="studio-cross" aria-hidden="true">⋆✴︎˚｡⋆</span>
        <p className="studio-label">THE ART OF<br/>BEING YOURSELF.</p>
        <span className="studio-rule"/>
        <div className="studio-heading" aria-hidden="true">
          <span className="studio-mask"><span className="studio-word">- own</span></span>
          <span className="studio-mask"><span className="studio-word">way</span></span>
        </div>
        <p className="studio-caption">BEYOND<br/>THE ORDINARY.</p>
        <span className="studio-cross studio-cross-bottom" aria-hidden="true">────۶ৎ────</span>
      </div>
      {/*Scroll button*/}
      <a href="#collections" className="studio-scroll">
        SCROLL TO EXPLORE <ArrowDownRight size={17} strokeWidth={1.5}/>
      </a>
    </section>
  );
}
export default HeroSection;