const API_KEY = import.meta.env.VITE_API_FOOTBALL_KEY

const BASE_URL = "https://v3.football.api-sports.io"

// Función mejorada: ahora acepta timezone (por defecto Argentina)
export async function getMatchesByDate(date, timezone = "America/Argentina/Buenos_Aires") {
  try {
    const url = `https://v3.football.api-sports.io/fixtures?date=${date}&timezone=${timezone}`

    const res = await fetch(url, {
      headers: {
        "x-apisports-key": API_KEY,
      },
    })

    if (!res.ok) {
      throw new Error(`Error API: ${res.status}`)
    }

    const data = await res.json()
    return data.response || []
  } catch (error) {
    console.error(`Error fetching matches for date ${date}:`, error)
    return []
  }
}

// funcion partidos en juego

export async function getLiveMatches(timezone = "America/Argentina/Buenos_Aires") {
  try {
    const url = `${BASE_URL}/fixtures?live=all&timezone=${timezone}`

    const res = await fetch(url, {
      headers: {
        "x-apisports-key": API_KEY,
      },
    })

    if (!res.ok) {
      throw new Error(`Error API: ${res.status}`)
    }

    const data = await res.json()
    return data.response || []
  } catch (error) {
    console.error("Error fetching live matches:", error)
    return []
  }
}