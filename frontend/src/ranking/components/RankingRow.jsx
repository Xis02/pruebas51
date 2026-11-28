/**
 * RankingRow.jsx
 * ──────────────
 * Fila individual de la tabla de ranking.
 * - Muestra posición, avatar, nombre y puntaje.
 * - Aplica estilos de podio (oro/plata/bronce) para #1-#3.
 * - Resalta la fila si pertenece al usuario autenticado.
 */
import React from 'react';
import s from '../styles/ranking.module.css';
import PodiumBadge from './PodiumBadge';

const ROW_STYLES = {
  1: s.rowGold,
  2: s.rowSilver,
  3: s.rowBronze,
};

export default function RankingRow({ user, position, isPersonal }) {
  const podiumClass = ROW_STYLES[position] || '';
  const personalClass = isPersonal ? s.rowPersonal : '';

  return (
    <tr className={`${s.row} ${podiumClass} ${personalClass}`}>
      <td>
        {position <= 3 ? (
          <PodiumBadge position={position} />
        ) : (
          <span className={s.position}>#{position}</span>
        )}
      </td>
      <td>
        <span
          className={s.avatar}
          role="img"
          aria-label={`Sin foto de perfil: ${user.username}`}
        >
          <svg viewBox="0 0 36 36" aria-hidden="true">
            <circle cx="18" cy="12" r="6" />
            <path d="M6 32c.7-7 5.2-11 12-11s11.3 4 12 11" />
          </svg>
        </span>
      </td>
      <td>
        <span className={s.username}>{user.username}</span>
      </td>
      <td>
        <span className={s.score}>{user.score.toLocaleString()}</span>
      </td>
    </tr>
  );
}
