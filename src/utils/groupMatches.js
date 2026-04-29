import { IMPORTANT_LEAGUES } from "@/constants/leagues"

export function groupMatchesByLeague(matches) {
  // filtrar ligas importantes
  const filtered = matches.filter(m =>
    IMPORTANT_LEAGUES.includes(m.league.id)
  )

  // agrupar
  const grouped = {}

  filtered.forEach(match => {
    const leagueId = match.league.id

    if (!grouped[leagueId]) {
      grouped[leagueId] = {
        league: match.league,
        matches: []
      }
    }

    grouped[leagueId].matches.push(match)
  })

  return Object.values(grouped)
}