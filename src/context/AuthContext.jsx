import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

function loadData(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

async function hashPassword(password, salt) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']
  );
  const hash = await crypto.subtle.deriveBits({
    name: 'PBKDF2', salt: encoder.encode(salt),
    iterations: 600000, hash: 'SHA-256'
  }, key, 256);
  return Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2, '0')).join('');
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => loadData('kritima-user', null));
  const [accounts, setAccounts] = useState(() => loadData('kritima-accounts', {}));
  const account = user ? accounts[user.email] : null;
  const profile = account?.profile || null;
  const addresses = account?.addresses || [];
  const orders = account?.orders || [];

  useEffect(() => {
    if (user) localStorage.setItem('kritima-user', JSON.stringify(user));
    else localStorage.removeItem('kritima-user');
  }, [user]);

  useEffect(() => {
    localStorage.setItem('kritima-accounts', JSON.stringify(accounts));
  }, [accounts]);

  //Authentication
  async function register(name, email, password) {
    const address = email.trim().toLowerCase();
    if (accounts[address]) throw new Error('An account with this email already exists.');
    if (password.length < 8) throw new Error('Password must contain at least 8 characters.');

    const salt = crypto.randomUUID();
    const passwordHash = await hashPassword(password, salt);
    const details = { name: name.trim(), email: address, phone: '' };

    setAccounts(prev => ({
      ...prev,
      [address]: { profile: details, salt, passwordHash, addresses: [], orders: [] }
    }));
    setUser(details);
  }

  async function login(email, password) {
    const address = email.trim().toLowerCase();
    const existing = accounts[address];

    if (!existing) throw new Error('No account found. Please create an account.');
    if (!existing.passwordHash || !existing.salt)
      throw new Error('This account was created using the previous system. Please use a new email.');

    const passwordHash = await hashPassword(password, existing.salt);
    if (passwordHash !== existing.passwordHash)
      throw new Error('Incorrect email or password.');

    setUser(existing.profile);
  }

  function logout() {
    setUser(null);
  }

  function updateAccount(update) {
    if (!user) return;
    setAccounts(prev => {
      const current = prev[user.email];
      return current ? { ...prev, [user.email]: update(current) } : prev;
    });
  }

  //Personal details
  function updateProfile(details) {
    updateAccount(current => ({
      ...current,
      profile: {
        ...current.profile,
        name: details.name.trim(),
        phone: details.phone.trim()
      }
    }));
  }

  //Address book
  function saveAddress(details) {
    const id = details.id || crypto.randomUUID();

    updateAccount(current => {
      const exists = current.addresses.some(item => item.id === id);
      const address = { ...details, id, isDefault: details.isDefault || !current.addresses.length };
      let list = exists
        ? current.addresses.map(item => item.id === id ? address : item)
        : [...current.addresses, address];

      if (address.isDefault) list = list.map(item => ({ ...item, isDefault: item.id === id }));
      if (!list.some(item => item.isDefault) && list.length) list[0] = { ...list[0], isDefault: true };

      return { ...current, addresses: list };
    });
  }

  function removeAddress(id) {
    updateAccount(current => {
      const list = current.addresses.filter(item => item.id !== id);
      if (!list.some(item => item.isDefault) && list.length) list[0] = { ...list[0], isDefault: true };
      return { ...current, addresses: list };
    });
  }

  function setDefaultAddress(id) {
    updateAccount(current => ({
      ...current,
      addresses: current.addresses.map(item => ({ ...item, isDefault: item.id === id }))
    }));
  }

  //Order history
  function addOrder(order) {
    updateAccount(current => ({ ...current, orders: [order, ...current.orders] }));
  }

  return (
    <AuthContext.Provider value={{
      user: profile, login, register, logout,
      isAuthenticated: Boolean(account?.passwordHash),
      updateProfile, addresses, saveAddress, removeAddress,
      setDefaultAddress, orders, addOrder
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}