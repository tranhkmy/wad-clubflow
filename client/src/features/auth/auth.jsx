import React from 'react';
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../shared/api.js';

export const homes = {
  executive: '/exec',
  applicant: '/applications',
  interviewer: '/interviews',
};
const sessionKey = 'clubflow.session';
const AuthContext = createContext(null);

function isSession(value) {
  return (
    typeof value?.token === 'string' &&
    value.token.length > 0 &&
    typeof value.user?.id === 'string' &&
    typeof value.user.email === 'string' &&
    typeof value.user.name === 'string' &&
    Object.hasOwn(homes, value.user.role)
  );
}

function readSession() {
  try {
    const value = JSON.parse(sessionStorage.getItem(sessionKey));
    return isSession(value) ? value : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(readSession);
  const sessionRef = useRef(session);
  const [sessionMessage, setSessionMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    function unauthorized(event) {
      if (sessionRef.current?.token !== event.detail) return;
      const next = window.location.pathname + window.location.search + window.location.hash;
      sessionStorage.removeItem(sessionKey);
      sessionRef.current = null;
      setSessionMessage('Your session has expired. Please sign in again.');
      setSession(null);
      navigate('/sign-in?' + new URLSearchParams({ next }), { replace: true });
    }
    window.addEventListener('clubflow:unauthorized', unauthorized);
    return () => window.removeEventListener('clubflow:unauthorized', unauthorized);
  }, [navigate]);

  async function signIn(credentials, signal) {
    const value = await api('/api/auth/login', { method: 'POST', body: credentials, signal });
    if (!isSession(value)) throw new Error('The sign-in service returned an invalid session.');
    signal?.throwIfAborted();
    sessionStorage.setItem(sessionKey, JSON.stringify(value));
    sessionRef.current = value;
    setSessionMessage('');
    setSession(value);
  }

  function signOut() {
    sessionStorage.removeItem(sessionKey);
    sessionRef.current = null;
    setSessionMessage('');
    setSession(null);
  }

  return (
    <AuthContext.Provider value={{ session, sessionMessage, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
