import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import './Newsletter.css';

//Saved subscriptions
function getSubscribers() {
  try {
    const saved = JSON.parse(localStorage.getItem('kritima-newsletter'));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function Newsletter() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  //Subscribe
  function handleSubmit(event) {
    event.preventDefault();
    const address = email.trim().toLowerCase();
    const subscribers = getSubscribers();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
      setMessage('Please enter a valid email address.');
      return;
    }
    if (subscribers.includes(address)) {
      setMessage("You're already on the list!");
      return;
    }
    try {
      localStorage.setItem('kritima-newsletter', JSON.stringify([...subscribers, address]));
      setSubscribed(true);
      setMessage("You're on the list!");
      setEmail('');
    } catch {
      setMessage('Unable to subscribe. Please try again.');
    }
  }

  return (
    <section className="newsletter">
      <div className="newsletter-content">
        <p className="newsletter-label">THE STUDIO LETTER</p>
        <h2>Good style. Good company.</h2>
        <p>New collections, exclusive edits and a little inspiration. Straight to your inbox.</p>
      </div>
      <div className="newsletter-form">
        {subscribed ? (
          <div className="newsletter-success" role="status">
            <Check size={20}/> {message}
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <input type="email" value={email} placeholder="Your email address" aria-label="Email address" required onChange={event => {
              setEmail(event.target.value);
              setMessage('');
            }}/>
            <button type="submit">SUBSCRIBE <ArrowUpRight size={16}/></button>
          </form>
        )}
        {!subscribed && message && <p className="newsletter-message" role="status">{message}</p>}
        <p className="newsletter-note">No noise. Just the good stuff.</p>
      </div>
    </section>
  );
}
export default Newsletter;