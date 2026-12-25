import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import CustomerServiceSidebar from '../components/common/CustomerServiceSidebar';
import Footer from '../components/layout/Footer';
import './Contact.css';

const topics = [
  'Order enquiry',
  'Shipping & delivery',
  'Returns & refunds',
  'Product information',
  'Payment enquiry',
  'Feedback',
  'Other'
];

function Contact() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    subject: '',
    orderNumber: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  //Update form
  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setError('');
    setSubmitted(false);
  }

  //Validate enquiry
  function handleSubmit(e) {
    e.preventDefault();

    if (form.name.trim().length < 2) {
      return setError('Please enter your full name.');
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      return setError('Please enter a valid email address.');
    }

    if (!form.subject) {
      return setError('Please select an enquiry topic.');
    }

    if (form.message.trim().length < 10) {
      return setError('Please enter a message of at least 10 characters.');
    }

    setSubmitted(true);
    setError('');
    setForm(prev => ({ ...prev, subject: '', orderNumber: '', message: '' }));
  }

  return (
    <>
      <section className="service-page">
        <header className="service-heading">
          <h1>Customer service</h1>
        </header>

        <div className="service-layout">
          <CustomerServiceSidebar/>

          <div className="service-content">
            <h2>Contact us</h2>
            <p className="service-description">
              For assistance with an order, please include your order number in your enquiry.
            </p>

            <form className="contact-form" onSubmit={handleSubmit}>
              <label>
                What do you need help with?
                <select name="subject" value={form.subject} onChange={handleChange} required>
                  <option value="">Select a topic</option>
                  {topics.map(topic => (
                    <option key={topic} value={topic}>{topic}</option>
                  ))}
                </select>
              </label>

              <div className="contact-form-grid">
                <label>
                  Name
                  <input name="name" value={form.name} onChange={handleChange} autoComplete="name" required/>
                </label>

                <label>
                  Email
                  <input type="email" name="email" value={form.email} onChange={handleChange} autoComplete="email" required/>
                </label>
              </div>

              <label>
                Order number <span>(optional)</span>
                <input name="orderNumber" value={form.orderNumber} onChange={handleChange} placeholder="KS-XXXXXXXX"/>
              </label>

              <label>
                Message
                <textarea name="message" value={form.message} onChange={handleChange} rows={6} maxLength={1000} required/>
                <span className="contact-character-count">{form.message.length}/1000</span>
              </label>

              {error && <p className="contact-error" role="alert">{error}</p>}

              {submitted && (
                <div className="contact-success" role="status">
                  <CheckCircle size={18}/>
                  <p>Demo enquiry completed. No message was sent.</p>
                </div>
              )}

              <button type="submit" className="contact-submit">Send message</button>
              <p className="contact-note">This form is currently available for demonstration purposes.</p>
            </form>

            <div className="service-help">
              <h3>Looking for a quick answer?</h3>
              <Link to="/faqs">Visit our frequently asked questions.</Link>
            </div>
          </div>
        </div>
      </section>
      <Footer/>
    </>
  );
}

export default Contact;