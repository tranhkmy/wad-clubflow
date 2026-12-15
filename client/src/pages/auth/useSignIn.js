import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { suggestedAccount } from '../../utils/demoAccounts.js';
import { useAuth } from '../../context/AuthContext.jsx';

export function useSignIn() {
  const { session, sessionMessage, signIn } = useAuth();
  const [query] = useSearchParams();
  const next = query.get('next');
  const account = suggestedAccount(query.get('account'));
  const [values, setValues] = useState(() => ({ email: account?.email || '', password: '' }));
  const [fields, setFields] = useState({});
  const [message, setMessage] = useState('');
  const [pending, setPending] = useState(false);
  const request = useRef(null);
  useEffect(() => () => request.current?.abort(), []);
  useEffect(() => {
    request.current?.abort();
    request.current = null;
    setPending(false);
    setValues({ email: account?.email || '', password: '' });
    setFields({});
    setMessage('');
  }, [account?.email]);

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
      if (request.current === controller) request.current = null;
      if (!controller.signal.aborted) setPending(false);
    }
  }

  return {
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
  };
}
