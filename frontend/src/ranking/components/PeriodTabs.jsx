/**
 * PeriodTabs.jsx
 * ──────────────
 * Pestañas para alternar entre Semanal | Mensual | Histórico.
 * Usa las clases .tactile-btn-secondary / .is-active del design-system
 * replicadas en CSS Module para mantener la estética sin tocar globales.
 *
 * Integra soundManager.playClick() opcionalmente.
 */
import React from 'react';
import s from '../styles/ranking.module.css';

const PERIODS = [
  { key: 'weekly', label: 'Semanal' },
  { key: 'monthly', label: 'Mensual' },
  { key: 'all-time', label: 'Histórico' },
];

let soundManager = null;
try {
  // Intento de import seguro — si no existe, se ignora sin romper
  // En producción real: import soundManager from '../../data/audioConfig';
  // soundManager = require('../../data/audioConfig').soundManager;
} catch { /* noop */ }

export default function PeriodTabs({ period, onChange }) {
  const handleClick = (key) => {
    if (key === period) return;
    soundManager?.playClick?.();
    onChange(key);
  };

  return (
    <div className={s.tabs}>
      {PERIODS.map((p) => (
        <button
          key={p.key}
          type="button"
          className={`${s.tab} ${p.key === period ? s.tabActive : ''}`}
          onClick={() => handleClick(p.key)}
          aria-pressed={p.key === period}
        >
          {p.label}
        </button>
      ))}
    </div>
  );
}
