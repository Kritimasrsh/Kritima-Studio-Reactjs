
import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

function EditorialSection() {
  const sectionRef = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(
      '(prefers-reduced-motion: no-preference)',
      () => {

        gsap.from('.editorial-word', {
          yPercent: 110,
          duration: 1.3,
          stagger: 0.15,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse'
          }
        });

        gsap.from('.editorial-bottom', {
          opacity: 0,
          y: 50,
          duration: 1,
          scrollTrigger: {
            trigger: '.editorial-bottom',
            start: 'top 90%'
          }
        });

        gsap.to('.editorial-asterisk', {
          rotation: 180,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5
          }
        });
      }
    );

    return () => mm.revert();

  }, { scope: sectionRef });

  return (
    <section
      className="editorial-section"
      id="collections"
      ref={sectionRef}
    >

      <div className="editorial-top">
        <span>// THE STUDIO</span>
        <span>EST. 2026</span>
      </div>

      <div className="editorial-asterisk">
        ✳
      </div>

      <h2 className="editorial-heading">

        <span className="word-mask">
          <span className="editorial-word">
            Not just
          </span>
        </span>

        <span className="word-mask">
          <span className="editorial-word">
            what you wear.
          </span>
        </span>

        <span className="word-mask">
          <span className="editorial-word accent-text">
            Who you are.
          </span>
        </span>

      </h2>

      <div className="editorial-bottom">

        <p>
          Fashion without boundaries.
          A collection built around individuality,
          movement and the freedom to express yourself.
        </p>

        <a
          href="#featured-products"
          className="editorial-link"
        >
          Explore the collection
          <ArrowUpRight size={22} />
        </a>

      </div>

    </section>
  );
}

export default EditorialSection;
