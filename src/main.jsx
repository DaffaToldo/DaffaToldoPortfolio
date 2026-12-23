import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'geist/css/sans.css';
import 'geist/css/mono.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
