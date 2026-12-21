import { useSignIn } from './useSignIn.js';
import React from 'react';

import { Navigate } from 'react-router-dom';
import { homes } from '../../context/AuthContext.jsx';
import { Input, Button } from '../../components/public/Ui.jsx';
import { allowedDestination } from '../../app/routes.js';

export function SignIn() {
  const {
    session,
    sessionMessage,
    next,
    values,
    setValues,
    fields,
    setFields,
    message,
    setMessage,
    pending,
    submit,
  } = useSignIn();
  if (session) {
    const role = session.user.role;
    return <Navigate replace to={allowedDestination(next, role) ?? homes[role]} />;
  }
  return (
    <section className="cf-sign-in cf-daisy cfui-card">
      <h1>Welcome back.</h1>
      <p>Sign in with an account provided by your club.</p>
      {next?.startsWith('/apply/') && (
        <p className="cf-notice cfui-alert">
          Sign in with your Applicant account to continue to your selected position.
        </p>
      )}
      {sessionMessage && <p role="alert">{sessionMessage}</p>}
      <form onSubmit={submit} noValidate aria-busy={pending}>
        {['email', 'password'].map((name) => (
          <Input
            key={name}
            className="cfui-input"
            id={name}
            name={name}
            label={name === 'email' ? 'Email' : 'Password'}
            type={name}
            required
            autoComplete={name === 'email' ? 'username' : 'current-password'}
            value={values[name]}
            readOnly={pending}
            error={fields[name]}
            onChange={(event) => {
              setValues({ ...values, [name]: event.target.value });
              setFields({ ...fields, [name]: undefined });
              setMessage('');
            }}
          />
        ))}
        {message && (
          <p className="error" role="alert">
            {message}
          </p>
        )}
        <Button className="cfui-btn" type="submit" disabled={pending}>
          {pending ? 'Signing in…' : 'Sign in'}
        </Button>
      </form>
      <p className="cf-account-note">
        Use the account provided to you by the club. Need access? Contact your club Executive.
      </p>
    </section>
  );
}
