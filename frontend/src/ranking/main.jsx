/**
 * main.jsx  — Entry-point independiente del ranking.
 *
 * Monta RankingPage con los estilos globales de la plataforma
 * y un usuario mock simulado.  Se sirve en localhost:8085 con:
 *
 *   npm run dev:ranking
 */
import React from 'react';
import ReactDOM from 'react-dom/client';
import '../styles.css';                 // PlatformStyles (variables CSS globales)
import RankingPage from './RankingPage';

// Usuario simulado — en producción lo recibiría del contexto de auth
const MOCK_USER = { id: 'user-7' };

ReactDOM.createRoot(document.getElementById('ranking-root')).render(
  <React.StrictMode>
    <div style={{ minHeight: '100vh', padding: '2rem 1rem', maxWidth: 1180, margin: '0 auto' }}>
      <RankingPage currentUser={MOCK_USER} />
    </div>
  </React.StrictMode>
);
