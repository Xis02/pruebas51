/**
 * RankingPage.jsx
 * ───────────────
 * Componente raíz del micro-frontend de Ranking.
 *
 * PROPS:
 *   currentUser  — { id: string } | null  (usuario autenticado; null si no hay sesión)
 *   apiBaseUrl   — string (opcional; si se pasa, sobreescribe VITE_RANKING_API_URL)
 *
 * INTEGRACIÓN:
 *   Este componente se monta dentro de un <Outlet /> o se importa directamente:
 *
 *     import RankingPage from './ranking/RankingPage';
 *     <Route path="ranking" element={<RankingPage currentUser={user} />} />
 *
 *   No incluye <BrowserRouter> ni estilos globales.
 *   Respeta width: 100% del contenedor padre.
 */
import React, { useState } from 'react';
import s from './styles/ranking.module.css';
import { useRanking } from './hooks/useRanking';
import PeriodTabs from './components/PeriodTabs';
import ResetCountdown from './components/ResetCountdown';
import RankingTable from './components/RankingTable';
import RankingSkeleton from './components/RankingSkeleton';
import ErrorBanner from './components/ErrorBanner';
import PersonalBar from './components/PersonalBar';

export default function RankingPage({ currentUser = null }) {
  const [period, setPeriod] = useState('all-time');

  const userId = currentUser?.id || null;
  const { top50, loading, error, refetch, personalInfo, resetDate } = useRanking(period, userId);

  const showReset = period !== 'all-time' && resetDate;

  return (
    <section className={`${s.root} tactile-panel`} style={{ padding: '1.4rem' }}>
      {/* ── Header: Título + filtros ── */}
      <div className={s.header}>
        <h2>🏆 Ranking de Jugadores</h2>
        <PeriodTabs period={period} onChange={setPeriod} />
      </div>

      {/* ── Indicador de reinicio (solo semanal/mensual) ── */}
      {showReset && <ResetCountdown resetDate={resetDate} />}

      {/* ── Estado de carga ── */}
      {loading && <RankingSkeleton />}

      {/* ── Error con reintentar ── */}
      {error && !loading && <ErrorBanner message={error} onRetry={refetch} />}

      {/* ── Tabla del Top 50 ── */}
      {!loading && !error && (
        <RankingTable rankings={top50} currentUserId={userId} />
      )}

      {/* ── Barra personal fija (solo si fuera del top visible) ── */}
      {!loading && personalInfo && (
        <PersonalBar personalInfo={personalInfo} />
      )}
    </section>
  );
}
