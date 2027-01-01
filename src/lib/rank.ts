export type Ranking = { team: string; score: number }[];

// Scores each team by the average similarity of its three closest examples (vectors are unit length).
export function rankTeams(query: number[], known: number[][], labels: string[], k = 3): Ranking {
  const byTeam = new Map<string, number[]>();
  known.forEach((v, i) => {
    const score = v.reduce((sum, x, j) => sum + x * query[j], 0);
    byTeam.set(labels[i], [...(byTeam.get(labels[i]) ?? []), score]);
  });
  return [...byTeam]
    .map(([team, scores]) => {
      const top = scores.sort((a, b) => b - a).slice(0, k);
      return { team, score: top.reduce((a, b) => a + b, 0) / top.length };
    })
    .sort((a, b) => b.score - a.score);
}
