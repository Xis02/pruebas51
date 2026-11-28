/**
 * RankingSkeleton.jsx
 * ───────────────────
 * Placeholder animado que se muestra mientras se cargan los datos del ranking.
 * Renderiza 8 filas con efecto shimmer usando los colores de la plataforma.
 */
import React from 'react';
import s from '../styles/ranking.module.css';

const ROWS = 8;

export default function RankingSkeleton() {
  return (
    <div className={s.skeleton} aria-label="Cargando ranking…" role="status">
      {Array.from({ length: ROWS }, (_, i) => (
        <div key={i} className={s.skeletonRow} />
      ))}
    </div>
  );
}
