import { useSignIn } from './useSignIn.js';
import React from 'react';

import { Link, Navigate } from 'react-router-dom';
import { homes } from '../../context/AuthContext.jsx';
import { Input, Button } from '../../components/public/Ui.jsx';
import { allowedDestination } from '../../app/routes.js';
import { demoAccounts } from '../../utils/demoAccounts.js';

export function SignIn() {
  const {
    session,
    sessionMessage,
    account,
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
    <section className="cf-sign-in">
      <h1>Welcome back.</h1>
      <p>Sign in with an account provided by your club.</p>
      <nav className="cf-sign-in-accounts" aria-label="Demo accounts">
        {demoAccounts.map(({ key, label }) => {
          const query = new URLSearchParams(next ? { next } : {});
          query.set('account', key);
          return (
            <Link
              key={key}
              to={`/login?${query}`}
              aria-current={account?.key === key ? 'page' : undefined}
            >
              {label}
            </Link>
          );
        })}
      </nav>
      {next?.startsWith('/apply/') && (
        <p className="cf-notice">
          Sign in with your Applicant account to continue to your selected position.
        </p>
      )}
      {account && (
        <p className="cf-notice">
          Sign in with the provided {account.label} account. Selecting a role does not grant access;
          your account is verified when you sign in.
        </p>
      )}
      {sessionMessage && <p role="alert">{sessionMessage}</p>}
      <form onSubmit={submit} noValidate aria-busy={pending}>
        {['email', 'password'].map((name) => (
          <Input
            key={name}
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
        <Button type="submit" disabled={pending}>
          {pending ? 'Signing in…' : 'Sign in'}
        </Button>
      </form>
      <p className="cf-account-note">
        Use the account provided to you by the club. Need access? Contact your club Executive.
      </p>
    </section>
  );
}
