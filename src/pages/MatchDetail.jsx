import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import Lineups from "@/components/match/Lineups"
import Substitutes from "@/components/match/Substitutes" // 👈 importar
import { getMatchById } from "@/services/mockApi"

function MatchDetail() {
  const { id } = useParams()
  const [match, setMatch] = useState(null)

  useEffect(() => {
    const fetchMatch = async () => {
      const data = await getMatchById(id)
      setMatch(data)
    }

    fetchMatch()
  }, [id])

  if (!match || !match.teams) {
    return <p>Cargando...</p>
  }

  return (
    <div className="p-4">
  <h1 className="text-xl font-bold text-white">
    {match.teams.home.name} vs {match.teams.away.name}
  </h1>

  <p className="text-white">
    {match.goals.home} - {match.goals.away}
  </p>

  <p className="text-sm text-muted-foreground">
    Estado: {match.fixture.status.long}
  </p>

  {/* 🔥 Layout responsive */}
  <div className="flex flex-col lg:flex-row gap-6 mt-4">
    
    {/* 🟩 Cancha */}
    <div className="flex-1">
      <Lineups lineups={match.lineups} match={match} />
    </div>

    {/* 🟦 Suplentes */}
    <div className="flex-1">
      <Substitutes lineups={match.lineups} match={match}/>
    </div>

  </div>
</div>
  )
}

export default MatchDetail