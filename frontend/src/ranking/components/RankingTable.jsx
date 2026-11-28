/**
 * RankingTable.jsx
 * ────────────────
 * Tabla con el Top-50 de usuarios.
 * Renderiza filas con RankingRow y delega estilos de podio/personal a cada fila.
 */
import React from 'react';
import s from '../styles/ranking.module.css';
import RankingRow from './RankingRow';

export default function RankingTable({ rankings, currentUserId }) {
  return (
    <div className={s.tableWrap}>
      <table className={s.table}>
        <thead>
          <tr>
            <th>Pos</th>
            <th>Perfil</th>
            <th>Usuario</th>
            <th style={{ textAlign: 'right' }}>Puntaje</th>
          </tr>
        </thead>
        <tbody>
          {rankings.map((user, idx) => (
            <RankingRow
              key={user.id}
              user={user}
              position={idx + 1}
              isPersonal={currentUserId && user.id === currentUserId}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
