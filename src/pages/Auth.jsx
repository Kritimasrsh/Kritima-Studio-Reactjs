import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowUpRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

function Auth() {
  const { login, register, isAuthenticated } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const isRegister = location.pathname === '/register';
  const allowedRoutes = ['/checkout', '/profile', '/orders'];
  const from = allowedRoutes.includes(location.state?.from) ? location.state.from : '/profile';

  if (isAuthenticated) return <Navigate to={from} replace/>;

  async function handleSuccess(data) {
    if (isRegister) await register(data.name, data.email, data.password);
    else await login(data.email, data.password);
    navigate(from, { replace: true });
  }

  return (
    <section className="auth-page">
      <div className="auth-top">
        <span>YOUR ACCOUNT</span>
        <Link to="/">BACK TO STUDIO <ArrowUpRight size={14}/></Link>
      </div>

      <div className="auth-heading">
        <h1>{isRegister ? 'Join the Studio.' : 'Welcome to the Studio.'}</h1>
        <p>{from === '/checkout'
          ? 'Sign in or create an account to continue your purchase.'
          : isRegister
            ? 'Create an account to make the most of your shopping experience.'
            : 'Sign in to access your account, saved pieces and orders.'}</p>
      </div>

      <div className="auth-card">
        <div className="auth-tabs">
          <Link to="/login" state={{ from }} className={!isRegister ? 'active' : ''}>SIGN IN</Link>
          <Link to="/register" state={{ from }} className={isRegister ? 'active' : ''}>CREATE ACCOUNT</Link>
        </div>

        <AuthForm key={location.pathname} isRegister={isRegister}
          onSuccess={handleSuccess} from={from}/>
      </div>

      <div className="auth-bottom">© 2026 KRITIMA STUDIO</div>
    </section>
  );
}

function PasswordField({ name, label, value, onChange }) {
  const [visible, setVisible] = useState(false);

  return (
    <label className="auth-label">
      {label}
      <span className="auth-field">
        <input type={visible ? 'text' : 'password'} name={name}
          placeholder={label} value={value} onChange={onChange}
          autoComplete="off" required/>
        <button type="button" onClick={() => setVisible(prev => !prev)}
          aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}>
          {visible ? <EyeOff size={18}/> : <Eye size={18}/>}
        </button>
      </span>
    </label>
  );
}

function AuthForm({ isRegister, onSuccess, from }) {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (loading) return;
    if (isRegister && form.name.trim().length < 2)
      return setError('Please enter your full name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      return setError('Please enter a valid email address.');
    if (form.password.length < 8)
      return setError('Password must contain at least 8 characters.');
    if (isRegister && form.password !== form.confirmPassword)
      return setError('Passwords do not match.');

    setLoading(true);
    try {
      await onSuccess(form);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      {isRegister && (
        <label className="auth-label">
          Full name
          <span className="auth-field">
            <input name="name" placeholder="Enter your full name"
              autoComplete="name" value={form.name} onChange={handleChange} required/>
          </span>
        </label>
      )}

      <label className="auth-label">
        Email address
        <span className="auth-field">
          <input type="email" name="email" placeholder="Enter your email"
            autoComplete="email" value={form.email} onChange={handleChange} required/>
        </span>
      </label>

      <PasswordField name="password" label="Password"
        value={form.password} onChange={handleChange}/>

      {isRegister && (
        <PasswordField name="confirmPassword" label="Confirm password"
          value={form.confirmPassword} onChange={handleChange}/>
      )}

      {error && <p className="auth-error" role="alert">{error}</p>}

      <button className="auth-submit" type="submit" disabled={loading}>
        {loading ? 'PLEASE WAIT...' : isRegister ? 'CREATE ACCOUNT' : 'SIGN IN'}
        {!loading && <ArrowUpRight size={18}/>}
      </button>

      <p className="auth-note">
        {isRegister ? 'Already have an account? ' : 'New to Kritima Studio? '}
        <Link to={isRegister ? '/login' : '/register'} state={{ from }}>
          {isRegister ? 'Sign in' : 'Create an account'}
        </Link>
      </p>

    </form>
  );
}

export default Auth;