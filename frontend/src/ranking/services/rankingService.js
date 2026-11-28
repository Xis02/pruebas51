/**
 * rankingService.js
 * ─────────────────
 * Capa de acceso a datos desacoplada.
 *
 * Por defecto consulta el backend Spring Boot local.
 * Para usar datos mock, define la variable de entorno vacía:
 *
 *   VITE_RANKING_API_URL=
 *
 * Endpoint esperado:
 *   GET {VITE_RANKING_API_URL}?period=weekly|monthly|all-time
 *
 * Respuesta esperada (JSON):
 *   {
 *     rankings: [ { id, username, score, reachedAt } ],
 *     resetDate: "2026-12-01T00:00:00Z" | null
 *   }
 *
 * CRITERIO DE DESEMPATE:
 * El servicio ordena por `score DESC` y luego por `reachedAt ASC`.
 * Esto significa que, ante scores idénticos, el usuario que alcanzó
 * ese puntaje PRIMERO aparece en posición superior.
 */

import { mockDatasets, mockResetDates } from '../data/mockRankings';

const API_URL = import.meta.env.VITE_RANKING_API_URL ?? '/api/ranking';
const USE_MOCK = !API_URL;
const MOCK_DELAY_MS = 420;

/**
 * Ordena rankings según score DESC → reachedAt ASC (desempate).
 * Se aplica siempre, tanto a datos mock como a datos reales,
 * por seguridad (no confiar en que el backend ya venga ordenado).
 */
function sortRankings(list) {
  return [...list].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return new Date(a.reachedAt).getTime() - new Date(b.reachedAt).getTime();
  });
}

/**
 * Obtiene el ranking para un período.
 * @param {'weekly'|'monthly'|'all-time'} period
 * @returns {Promise<{ rankings: Array, resetDate: string|null }>}
 */
export async function fetchRankings(period = 'all-time') {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, MOCK_DELAY_MS));
    const raw = mockDatasets[period] || mockDatasets['all-time'];
    return {
      rankings: sortRankings(raw),
      resetDate: mockResetDates[period] || null,
    };
  }

  // ── Fetch real ──
  const url = `${API_URL}?period=${encodeURIComponent(period)}`;
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`Error ${res.status}: no se pudo cargar el ranking.`);
  }

  const data = await res.json();
  return {
    rankings: sortRankings(data.rankings ?? data),
    resetDate: data.resetDate ?? null,
  };
}
