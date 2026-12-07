import React from 'react';
import { useEffect, useRef, useState } from 'react';
import { Navigate, useSearchParams } from 'react-router-dom';
import { homes, useAuth } from './auth.jsx';
import { allowedDestination } from '../../app/routes.js';

export function SignIn() {
  const { session, sessionMessage, signIn } = useAuth();
  const [query] = useSearchParams();
  const next = query.get('next');
  const [values, setValues] = useState({ email: '', password: '' });
  const [fields, setFields] = useState({});
  const [message, setMessage] = useState('');
  const [pending, setPending] = useState(false);
  const request = useRef(null);
  useEffect(() => () => request.current?.abort(), []);

  if (session) {
    const role = session.user.role;
    return <Navigate replace to={allowedDestination(next, role) ?? homes[role]} />;
  }

  async function submit(event) {
    event.preventDefault();
    if (request.current) return;

    const email = values.email.trim();
    const errors = {};
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Enter a valid email address.';
    }
    if (!values.password) {
      errors.password = 'Enter your password.';
    }
    setFields(errors);
    setMessage('');
    if (Object.keys(errors).length) {
      event.currentTarget.elements[Object.keys(errors)[0]].focus();
      return;
    }

    const controller = new AbortController();
    request.current = controller;
    setPending(true);
    try {
      await signIn({ email, password: values.password }, controller.signal);
    } catch (error) {
      if (!controller.signal.aborted) {
        setFields(error.fields ?? {});
        setMessage(
          error instanceof TypeError
            ? 'Could not reach the sign-in service. Try again.'
            : error.message,
        );
      }
    } finally {
      request.current = null;
      if (!controller.signal.aborted) setPending(false);
    }
  }

  return (
    <section className="panel">
      <h1>Sign in</h1>
      {sessionMessage && <p role="alert">{sessionMessage}</p>}
      <form onSubmit={submit} noValidate aria-busy={pending}>
        {['email', 'password'].map((name) => (
          <div className="field" key={name}>
            <label htmlFor={name}>{name === 'email' ? 'Email' : 'Password'}</label>
            <input
              id={name}
              name={name}
              type={name}
              required
              autoComplete={name === 'email' ? 'username' : 'current-password'}
              value={values[name]}
              readOnly={pending}
              aria-invalid={Boolean(fields[name])}
              aria-describedby={fields[name] ? `${name}-error` : undefined}
              onChange={(event) => {
                setValues({ ...values, [name]: event.target.value });
                setFields({ ...fields, [name]: undefined });
                setMessage('');
              }}
            />
            {fields[name] && (
              <p className="error" id={`${name}-error`}>
                {fields[name]}
              </p>
            )}
          </div>
        ))}
        {message && (
          <p className="error" role="alert">
            {message}
          </p>
        )}
        <button type="submit" disabled={pending}>
          {pending ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </section>
  );
}
