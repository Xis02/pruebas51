/**
 * mockRankings.js
 * ───────────────
 * 55 usuarios mock con puntajes y timestamps (reachedAt) para
 * demostrar el Top-50, desempates y posición personal fuera de rango.
 *
 * Criterio de desempate: si dos usuarios tienen el mismo score,
 * el que tiene `reachedAt` más antiguo (menor timestamp) se posiciona primero.
 *
 * Los datos ya vienen PRE-ORDENADOS en cada array por período para facilitar
 * el testeo, pero el hook `useRanking` SIEMPRE re-ordena por seguridad.
 */

function generateUsers() {
  const names = [
    'ShadowBlade99', 'NeonViper', 'PixelCrusher', 'GhostFrag', 'IronWolfX',
    'CyberNova', 'StormBreaker', 'ArcticFox_', 'BlazeMaster', 'VoidWalker',
    'QuantumRex', 'ThunderByte', 'CrimsonAce', 'DarkPulse', 'SilverArrow',
    'NightHawk42', 'MysticRune', 'OmegaFlare', 'TurboKnight', 'ZeroGravity',
    'PhantomEdge', 'LunarStrike', 'HexaBlitz', 'RogueComet', 'SteelWarden',
    'AshValkyrie', 'CobaltShift', 'InfernoKid', 'GlitchMatrix', 'PrismDelta',
    'WraithCore', 'BoltSniper', 'EmberFrost', 'SonicDrift', 'VenomPeak',
    'ChronoLoop', 'ApexRaven', 'FurySpawn', 'OrbitClaw', 'TitanShard',
    'PulseJinx', 'CipherDawn', 'RazorBloom', 'NovaSpike', 'MeteorGrind',
    'DuskProwler', 'FluxCaster', 'JadePhoenix', 'VortexHowl', 'ByteRogue',
    'EchoSentinel', 'ZephyrBane', 'ArcanaWolf', 'ReaperGlow', 'NebulaKin',
  ];

  return names.map((username, i) => ({
    id: `user-${i + 1}`,
    username,
  }));
}

const users = generateUsers();

/** Helper: ISO date `daysAgo` days in the past, with optional hour offset */
function daysAgo(days, hourOffset = 0) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(d.getHours() - hourOffset);
  return d.toISOString();
}

/**
 * Genera una lista de rankings para un período dado.
 * Incluye 2 pares de empate intencional para verificar el desempate por `reachedAt`.
 */
function buildPeriodData(multiplier = 1) {
  const base = users.map((u, i) => {
    // Scores descendentes con gaps variables
    let score = Math.round((12000 - i * 180 + (i % 3) * 25) * multiplier);
    // Empate intencional: posiciones 4-5 y 10-11 comparten puntaje
    if (i === 4) score = Math.round((12000 - 3 * 180 + (3 % 3) * 25) * multiplier);
    if (i === 10) score = Math.round((12000 - 9 * 180 + (9 % 3) * 25) * multiplier);

    return {
      ...u,
      score,
      // El usuario con índice menor alcanzó su puntaje antes (gana desempate)
      reachedAt: daysAgo(55 - i, i * 2),
    };
  });

  return base;
}

/** Datasets por período — el servicio selecciona uno según el filtro activo */
export const mockDatasets = {
  'all-time': buildPeriodData(1),
  monthly: buildPeriodData(0.6),
  weekly: buildPeriodData(0.25),
};

/**
 * Fechas de reinicio de cada ciclo (mock).
 * En producción, el backend las enviaría en la respuesta o como header.
 */
export const mockResetDates = {
  weekly: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000 + 5 * 60 * 60 * 1000).toISOString(), // ~3d 5h
  monthly: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000 + 8 * 60 * 60 * 1000).toISOString(), // ~14d 8h
};
