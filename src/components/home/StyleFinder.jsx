import { useState, useMemo, useRef } from 'react';
import { ArrowRight, ArrowLeft, RotateCcw, Check } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { products } from '../../data/products';
import ProductCard from '../common/ProductCard';
import '../../pages/Shop.css';
import './StyleFinder.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const questions = [
  {
    title: 'Which look speaks to you?',
    options: [
      { name: 'Minimal', image: '/images/stylefinder.jpg' },
      { name: 'Streetwear', image: '/images/streetwear.jpg' },
      { name: 'Elegant', image: '/images/elegant.jpg' },
      { name: 'Casual', image: '/images/everyday.jpg' }
    ]
  },
  {
    title: 'Which colors do you gravitate towards?',
    options: [
      { name: 'Neutrals', colors: ['#e1dbce', '#b9aa98', '#8c8175', '#a6a29a'] },
      { name: 'Dark tones', colors: ['#232323', '#343a46', '#604536', '#555555'] },
      { name: 'Soft colors', colors: ['#ede3da', '#c9d7e5', '#dcc4c6', '#d2d7c5'] },
      { name: 'Any color', colors: ['#b6a08b', '#647f98', '#9b6068', '#727e67'] }
    ]
  },
  {
    title: 'What are you dressing for?',
    options: [
      { name: 'Everyday wear', image: '/images/tops/linen.jpg' },
      { name: 'Work & university', image: '/images/blazer.jpg' },
      { name: 'Special occasions', image: '/images/dresses/maxi.jpg' },
      { name: 'Weekend outfits', image: '/images/denim.jpg' }
    ]
  }
];

const styles = {
  Minimal: [3, 4, 11, 13, 19, 21, 9, 10],
  Streetwear: [2, 5, 8, 22, 26, 16, 20, 10],
  Elegant: [1, 27, 31, 34, 23, 15, 9, 10],
  Casual: [5, 6, 8, 14, 16, 18, 20, 28]
};

const occasions = {
  'Everyday wear': ['tops-shirts', 'bottoms'],
  'Work & university': ['outerwear', 'tops-shirts', 'bottoms'],
  'Special occasions': ['dresses', 'accessories'],
  'Weekend outfits': ['tops-shirts', 'bottoms', 'footwear']
};

function matchesColor(color, preference) {
  const hex = color.replace('#', '');
  if (!/^[0-9a-f]{6}$/i.test(hex)) return false;

  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  const brightness = (r + g + b) / 3;
  const difference = Math.max(r, g, b) - Math.min(r, g, b);

  if (preference === 'Neutrals') return difference < 45;
  if (preference === 'Dark tones') return brightness < 100;
  if (preference === 'Soft colors') return brightness > 170;
  return true;
}

function RevealText({ children }) {
  return (
    <span className="finder-mask">
      <span className="finder-text">{children}</span>
    </span>
  );
}

function StyleFinder() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const finderRef = useRef(null);
  const completed = step === questions.length;

  //Recommendations
  const recommended = useMemo(() => {
    return products.map(product => {
      let score = 0;
      if (styles[answers[0]]?.includes(product.id)) score += 5;
      if (occasions[answers[2]]?.includes(product.category)) score += 3;
      if (product.colors?.some(color => matchesColor(color, answers[1]))) score += 2;
      return { product, score };
    }).sort((a, b) => b.score - a.score)
      .slice(0, 4).map(item => item.product);
  }, [answers]);

  //Heading animation
  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.fromTo('.finder-heading .finder-text', { yPercent: 110 }, {
      yPercent: 0, duration: 1.2, stagger: .12, ease: 'power3.out',
      scrollTrigger: {
        trigger: finderRef.current.querySelector('.finder-heading'),
        start: 'top 90%',
        end: 'bottom 10%',
        toggleActions: 'restart none restart none'
      }
    });
  }, { scope: finderRef });

  //Quiz animation
  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const selector = completed ? '.finder-result-heading' : '.finder-quiz';

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: finderRef.current.querySelector(selector),
        start: 'top 95%',
        end: 'bottom 5%',
        toggleActions: 'restart none restart none'
      }
    });

    timeline.fromTo(`${selector} .finder-text`, { yPercent: 110 }, {
      yPercent: 0, duration: .9, stagger: .08, ease: 'power3.out'
    });

    if (!completed) {
      timeline.fromTo('.finder-choice', { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: .65, stagger: .1, ease: 'power3.out'
      }, '<.1');
    }
  }, { scope: finderRef, dependencies: [step], revertOnUpdate: true });

  function selectAnswer(option) {
    setAnswers(previous => {
      const updated = [...previous];
      updated[step] = option;
      return updated;
    });
  }

  function restartQuiz() {
    setStep(0);
    setAnswers([]);
  }

  return (
    <section className="style-finder" ref={finderRef}>
      <div className="finder-heading">
        <h2><RevealText>Find your style.</RevealText></h2>
        <p><RevealText>Discover pieces that feel like you.</RevealText></p>
      </div>

      {!completed ? (
        <div className="finder-quiz">
          <div className="finder-question-header">
            <h3><RevealText>{questions[step].title}</RevealText></h3>
            <span><RevealText>0{step + 1} / 03</RevealText></span>
          </div>

          <div className="finder-progress">
            {questions.map((_, index) => (
              <span key={index} className={index <= step ? 'active' : ''}/>
            ))}
          </div>

          <div className="finder-choices" key={step}>
            {questions[step].options.map(option => (
              <button key={option.name}
                className={`finder-choice ${answers[step] === option.name ? 'active' : ''}`}
                onClick={() => selectAnswer(option.name)}
                aria-pressed={answers[step] === option.name}>

                <div className="finder-choice-media">
                  {option.image ? (
                    <img src={option.image} alt="" loading="lazy"/>
                  ) : (
                    <div className="finder-palette">
                      {option.colors.map(color => (
                        <span key={color} style={{ backgroundColor: color }}/>
                      ))}
                    </div>
                  )}

                  {answers[step] === option.name && (
                    <span className="finder-check"><Check size={15}/></span>
                  )}
                </div>

                <span className="finder-choice-name">{option.name}</span>
              </button>
            ))}
          </div>

          <div className="finder-actions">
            <button className="finder-back" disabled={step === 0}
              onClick={() => setStep(prev => prev - 1)}>
              <ArrowLeft size={17}/> BACK
            </button>

            <button className="finder-next" disabled={!answers[step]}
              onClick={() => setStep(prev => prev + 1)}>
              {step === 2 ? 'DISCOVER MY STYLE' : 'NEXT QUESTION'}
              <ArrowRight size={17}/>
            </button>
          </div>
        </div>
      ) : (
        <div className="finder-results">
          <div className="finder-result-heading">
            <div>
              <p><RevealText>CURATED FOR YOU</RevealText></p>
              <h3><RevealText>Your style: {answers[0]}.</RevealText></h3>
              <p><RevealText>Discover pieces selected around your preferences.</RevealText></p>
            </div>

            <button onClick={restartQuiz}>
              <RotateCcw size={15}/> RETAKE QUIZ
            </button>
          </div>

          <div className="finder-products">
            {recommended.map(product => (
              <ProductCard key={product.id} product={product}/>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default StyleFinder;