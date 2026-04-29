import { useNavigate } from "react-router-dom"
import { Card } from "@/components/ui/card"

function MatchCard({ match }) {
  const navigate = useNavigate()

  const home = match.teams.home
  const away = match.teams.away

  const status = match.fixture.status?.short
  const goalsHome = match.goals.home
  const goalsAway = match.goals.away

  const date = new Date(match.fixture.date)

  // ⏱ Hora en Argentina
  const time = date.toLocaleTimeString("es-AR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  })

  // 🔴 Estado visual
  const isLive = ["1H", "HT", "2H", "ET", "LIVE"].includes(status)
  const isFinished = ["FT", "AET", "PEN"].includes(status)

  return (
    <Card
      onClick={() => navigate(`/match/${match.fixture.id}`)}
      className="w-full p-4 transition cursor-pointer bg-zinc-900/40" style={{
    boxShadow: '0 0 0 0.4px rgba(255,255,255,0.3)'
  }}
    >
      <div className="flex items-center justify-between">

        {/* 🏠 HOME */}
        <div className="flex items-center gap-2 w-[40%]">
          <img src={home.logo} className="w-6 h-6" />
          <span className="truncate text-white">{home.name}</span>
        </div>

        {/* 🎯 CENTRO */}
        <div className="flex flex-col items-center justify-center w-[20%]">

          {/* 🔴 LIVE */}
          {isLive && (
            <span className="text-red-500 text-xs font-bold">
              {match.fixture.status.elapsed}'
            </span>
          )}

          {/* ⚽ RESULTADO */}
          {isLive || isFinished ? (
            <span className="font-bold text-lg">
              {goalsHome} - {goalsAway}
            </span>
          ) : (
            <span className="text-sm text-muted-foreground">
              {time}
            </span>
          )}

          {/* ⏱ estado abajo */}
          {!isLive && isFinished && (
            <span className="text-xs text-muted-foreground">
              Finalizado
            </span>
          )}
        </div>

        {/* 🏃 AWAY */}
        <div className="flex items-center justify-end gap-2 w-[40%]">
          <span className="truncate text-right text-white">{away.name}</span>
          <img src={away.logo} className="w-6 h-6" />
        </div>

      </div>
    </Card>
  )
}

export default MatchCard