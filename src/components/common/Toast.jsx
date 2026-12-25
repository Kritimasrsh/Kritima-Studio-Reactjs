import { useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import gsap from 'gsap';
import './Toast.css';

const icons = {
  success: CheckCircle2,
  info: Info,
  error: AlertCircle
};

function ToastItem({ toast, removeToast }) {
  const toastRef = useRef(null);
  const timerRef = useRef(null);
  const closingRef = useRef(false);
  const Icon = icons[toast.type] || Info;

  const dismiss = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    clearTimeout(timerRef.current);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    gsap.to(toastRef.current, {
      opacity: 0, x: reduced ? 0 : 25,
      duration: reduced ? 0 : .25,
      overwrite: true,
      onComplete: () => removeToast(toast.id)
    });
  }, [toast.id, removeToast]);

  useEffect(() => {
    const element = toastRef.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    closingRef.current = false;

    gsap.fromTo(element,
      { opacity: 0, x: reduced ? 0 : 25 },
      { opacity: 1, x: 0, duration: reduced ? 0 : .4, ease: 'power3.out' }
    );

    timerRef.current = setTimeout(dismiss, 3000);

    return () => {
      clearTimeout(timerRef.current);
      gsap.killTweensOf(element);
    };
  }, [dismiss]);

  return (
    <div className={`studio-toast ${toast.type}`} ref={toastRef}>
      <Icon className="toast-icon" size={19} strokeWidth={1.6}/>
      <p>{toast.message}</p>
      <button onClick={dismiss} aria-label="Dismiss notification">
        <X size={16} strokeWidth={1.5}/>
      </button>
      <span className="toast-progress" aria-hidden="true"/>
    </div>
  );
}

function Toast({ toasts, removeToast }) {
  return createPortal(
    <div className="toast-container" aria-live="polite" aria-atomic="false">
      {toasts.map(toast => (
        <ToastItem key={toast.id} toast={toast} removeToast={removeToast}/>
      ))}
    </div>,
    document.body
  );
}

export default Toast;