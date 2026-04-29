import MatchList from "./MatchList"

function LeagueSection({ league, matches }) {
  return (
    <div className="w-full mb-6">

      {/* Header liga */}
      <div className="flex items-center gap-2 mb-2">
        <img src={league.logo} className="w-5 h-5" />
        <h3 className="font-semibold text-white">{league.name}</h3>
      </div>

      {/* Partidos */}
      <MatchList matches={matches} />

    </div>
  )
}

export default LeagueSection