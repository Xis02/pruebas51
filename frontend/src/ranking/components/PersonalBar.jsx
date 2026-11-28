/**
 * PersonalBar.jsx
 * ───────────────
 * Barra fija (sticky) en la parte inferior que muestra la posición
 * personal del usuario autenticado cuando está fuera del Top visible.
 *
 * z-index: 50 (< 100, dentro del límite de la plataforma).
 */
import React from 'react';
import s from '../styles/ranking.module.css';

export default function PersonalBar({ personalInfo }) {
  if (!personalInfo || personalInfo.isInTop50) return null;

  return (
    <div className={s.personalBar} role="status" aria-live="polite">
      <span>
        Tu posición: <strong>#{personalInfo.position}</strong>
      </span>
      <span>
        Puntaje: <strong>{personalInfo.score.toLocaleString()}</strong>
      </span>
      {personalInfo.diff > 0 && (
        <span className={s.personalDiff}>
          ▲ Necesitas <strong>{personalInfo.diff.toLocaleString()}</strong> pts para subir
        </span>
      )}
    </div>
  );
}
