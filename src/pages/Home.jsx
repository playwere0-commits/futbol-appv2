import { useEffect, useMemo, useState } from "react"
import { getTodayMatches, getLiveMatches } from "@/services/mockApi"
import { groupMatchesByLeague } from "@/utils/groupMatches"
import LeagueSection from "@/components/match/LeagueSection"

function Home() {
  const [todayMatches, setTodayMatches] = useState([])
  const [liveMatches, setLiveMatches] = useState([])
  const [loading, setLoading] = useState(true)

  // 🚀 FETCH TODO (today + live)
  useEffect(() => {
    const fetchAll = async () => {
      try {
        setLoading(true)

        const [today, live] = await Promise.all([
          getTodayMatches(),
          getLiveMatches()
        ])

        setTodayMatches(today)
        setLiveMatches(live)

      } catch (error) {
        console.error("Error fetching matches:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchAll()
  }, [])

  // 🧠 MERGE (live pisa a today)
  const mergedMatches = useMemo(() => {
    const map = new Map()

    todayMatches.forEach(match => {
      map.set(match.fixture.id, match)
    })

    liveMatches.forEach(match => {
      map.set(match.fixture.id, match)
    })

    return Array.from(map.values())
  }, [todayMatches, liveMatches])

  // 📊 AGRUPAR POR LIGA
  const groupedMatches = useMemo(() => {
    return groupMatchesByLeague(mergedMatches)
  }, [mergedMatches])

  if (loading) {
    return (
      <div className="p-4 text-center text-muted-foreground">
        Cargando partidos...
      </div>
    )
  }

  return (
    <div className="p-4 w-full max-w-2xl mx-auto space-y-6">
      {groupedMatches.length === 0 && (
        <p className="text-center text-muted-foreground">
          No hay partidos disponibles hoy
        </p>
      )}

      {groupedMatches.map((group) => (
        <LeagueSection
          key={group.league.id}
          league={group.league}
          matches={group.matches}
        />
      ))}
    </div>
  )
}

export default Home