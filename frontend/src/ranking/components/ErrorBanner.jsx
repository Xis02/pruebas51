/**
 * ErrorBanner.jsx
 * ───────────────
 * Banner de error no destructivo con botón de Reintentar.
 * Usa --accent-crimson para el borde y .tactile-btn-secondary
 * replicado en CSS Module para el botón de acción.
 *
 * Integra soundManager.playClick() opcionalmente en Reintentar.
 */
import React from 'react';
import s from '../styles/ranking.module.css';

let soundManager = null;
try {
  // Mismo pattern seguro que PeriodTabs
} catch { /* noop */ }

export default function ErrorBanner({ message, onRetry }) {
  const handleRetry = () => {
    soundManager?.playClick?.();
    onRetry();
  };

  return (
    <div className={s.errorBanner} role="alert">
      <span>⚠️ {message}</span>
      <button type="button" className={s.tab} onClick={handleRetry}>
        Reintentar
      </button>
    </div>
  );
}
