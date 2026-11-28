/**
 * ResetCountdown.jsx
 * ──────────────────
 * Muestra el tiempo restante antes del reinicio del ciclo
 * semanal o mensual, como badge dorado con icono de reloj.
 *
 * Actualiza el display cada minuto para mantenerlo fresco
 * sin impactar rendimiento (no cada segundo).
 */
import React, { useState, useEffect } from 'react';
import s from '../styles/ranking.module.css';

function formatRemaining(isoDate) {
  if (!isoDate) return null;
  const diff = new Date(isoDate).getTime() - Date.now();
  if (diff <= 0) return 'Reiniciando…';

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  const parts = [];
  if (days > 0) parts.push(`${days}d`);
  if (hours > 0) parts.push(`${hours}h`);
  if (days === 0 && mins > 0) parts.push(`${mins}m`);
  return `Reinicio en ${parts.join(' ')}`;
}

export default function ResetCountdown({ resetDate }) {
  const [text, setText] = useState(() => formatRemaining(resetDate));

  useEffect(() => {
    if (!resetDate) return;
    setText(formatRemaining(resetDate));
    const id = setInterval(() => setText(formatRemaining(resetDate)), 60_000);
    return () => clearInterval(id);
  }, [resetDate]);

  if (!text) return null;

  return (
    <span className={s.resetBadge}>
      {/* Clock icon (inline SVG to avoid external deps) */}
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
      {text}
    </span>
  );
}
