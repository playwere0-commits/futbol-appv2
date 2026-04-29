import today from "@/mocks/today.json"
import live from "@/mocks/live.json"
import match from "@/mocks/match.json"

const delay = (ms) => new Promise(res => setTimeout(res, ms))

export const getTodayMatches = async () => {
  await delay(300)
  return today
}

export const getLiveMatches = async () => {
  await delay(300)
  return live
}

export const getMatchById = async (id) => {
  await delay(300)

  console.log("MOCK RAW:", match)

  if (!match.match) {
    console.error("❌ Estructura incorrecta en match.json")
    return null
  }

  return {
    ...match.match,
    lineups: match.lineups,
    statistics: match.statistics,
    players: match.match.players,
    events: match.match.events,
  }
}