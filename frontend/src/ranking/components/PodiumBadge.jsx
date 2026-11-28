/**
 * PodiumBadge.jsx
 * ───────────────
 * Insignia visual para los 3 primeros lugares del ranking.
 * Usa emojis de medalla + clases CSS Module con degradados
 * que consumen --accent-gold de PlatformStyles.
 */
import React from 'react';
import s from '../styles/ranking.module.css';

const MEDALS = {
  1: { emoji: '🥇', cls: s.badgeGold },
  2: { emoji: '🥈', cls: s.badgeSilver },
  3: { emoji: '🥉', cls: s.badgeBronze },
};

export default function PodiumBadge({ position }) {
  const medal = MEDALS[position];
  if (!medal) return null;
  return <span className={`${s.badge} ${medal.cls}`}>{medal.emoji}</span>;
}
