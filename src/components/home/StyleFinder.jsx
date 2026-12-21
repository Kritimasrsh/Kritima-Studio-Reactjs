import { useState, useMemo } from 'react';
import { ArrowRight, ArrowLeft, RotateCcw } from 'lucide-react';
import { products } from '../../data/products';
import ProductCard from '../common/ProductCard';
import '../../pages/Shop.css';
import './StyleFinder.css';

//Quiz questions
const questions = [
  {
    title: 'What is your everyday style?',
    options: ['Minimal', 'Streetwear', 'Elegant', 'Casual']
  },
  {
    title: 'Which colors do you prefer?',
    options: ['Neutrals', 'Dark tones', 'Soft colors', 'Any color']
  },
  {
    title: 'What are you shopping for?',
    options: ['Everyday wear', 'Work & university', 'Special occasions', 'Weekend outfits']
  }
];

//Style preferences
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

//Color matching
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

function StyleFinder() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const completed = step === questions.length;

  //Product recommendations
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
    <section className="style-finder">
      <div className="finder-heading">
        <p>YOUR STYLE. YOUR RULES.</p>
        <h2>Find your style.</h2>
      </div>
      {!completed ? (
        <div className="finder-layout">
          <div className="finder-image">
            <img src="/images/stylefinder.jpg" alt="Kritima Studio fashion editorial" loading="lazy"/>
            <span>THE ART OF BEING YOURSELF.</span>
          </div>
          <div className="finder-content">
            <p className="finder-step">QUESTION 0{step + 1} / 03</p>
            <div className="finder-progress">
              {questions.map((_, index) => (
                <span key={index} className={index <= step ? 'active' : ''}/>
              ))}
            </div>
            <h3>{questions[step].title}</h3>
            <div className="finder-options">
              {questions[step].options.map(option => (
                <button key={option} className={answers[step] === option ? 'active' : ''} onClick={() => selectAnswer(option)} aria-pressed={answers[step] === option}>
                  {option}<span/>
                </button>
              ))}
            </div>
            <div className="finder-actions">
              {step > 0 && (
                <button className="finder-back" onClick={() => setStep(step - 1)}>
                  <ArrowLeft size={16}/> BACK
                </button>
              )}
              <button className="finder-next" disabled={!answers[step]} onClick={() => setStep(step + 1)}>
                {step === 2 ? 'DISCOVER MY STYLE' : 'NEXT QUESTION'}
                <ArrowRight size={16}/>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="finder-results">
          <div className="finder-result-heading">
            <div>
              <p>CURATED FOR YOU</p>
              <h3>Your style: {answers[0]}.</h3>
              <p>Discover pieces selected around your preferences.</p>
            </div>
            <button onClick={restartQuiz}><RotateCcw size={15}/> RETAKE QUIZ</button>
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