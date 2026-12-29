import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './app/App.jsx';
import './styles/base.css';
import './styles/hero.css';
import './styles/workspace-theme.css';
import './styles/loading.css';
import './styles/records.css';
import './styles/executive-actions.css';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
