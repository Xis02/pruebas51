/**
 * useRanking.js
 * ─────────────
 * Hook principal del módulo de ranking.
 *
 * Responsabilidades:
 *  1. Llama a `fetchRankings(period)` cada vez que cambia el período.
 *  2. Calcula la posición personal del usuario autenticado en el ranking completo.
 *  3. Expone: data (top-50), loading, error, refetch, personalInfo, resetDate.
 *
 * El hook NO depende de ningún router ni de estado global del foro;
 * recibe el `currentUserId` como parámetro para mantenerse desacoplado.
 */

import { useState, useEffect, useCallback } from 'react';
import { fetchRankings } from '../services/rankingService';

const TOP_LIMIT = 50;

/**
 * Calcula la info personal dentro del ranking ordenado completo.
 * @returns {{ position, score, diff, isInTop50 } | null}
 */
function computePersonal(sortedAll, userId) {
  if (!userId) return null;
  const idx = sortedAll.findIndex((u) => u.id === userId);
  if (idx === -1) return null;

  const position = idx + 1;
  const score = sortedAll[idx].score;
  const diff = idx === 0 ? 0 : sortedAll[idx - 1].score - score + 1;

  return {
    id: userId,
    position,
    score,
    diff,
    isInTop50: position <= TOP_LIMIT,
  };
}

/**
 * @param {'weekly'|'monthly'|'all-time'} period
 * @param {string|null} currentUserId - id del usuario autenticado
 */
export function useRanking(period, currentUserId) {
  const [top50, setTop50] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [personalInfo, setPersonalInfo] = useState(null);
  const [resetDate, setResetDate] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { rankings, resetDate: rd } = await fetchRankings(period);
      setTop50(rankings.slice(0, TOP_LIMIT));
      setResetDate(rd);
      setPersonalInfo(computePersonal(rankings, currentUserId));
    } catch (err) {
      setError(err.message || 'Error al cargar el ranking.');
    } finally {
      setLoading(false);
    }
  }, [period, currentUserId]);

  useEffect(() => {
    load();
  }, [load]);

  return {
    /** Top 50 rankings ordenados */
    top50,
    /** true mientras se obtienen datos */
    loading,
    /** Mensaje de error o null */
    error,
    /** Vuelve a intentar la carga */
    refetch: load,
    /** Info personal: { id, position, score, diff, isInTop50 } | null */
    personalInfo,
    /** ISO string de la fecha de reinicio del ciclo actual (o null en "all-time") */
    resetDate,
  };
}
