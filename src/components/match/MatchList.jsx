import MatchCard from "./MatchCard"

function MatchList({ matches }) {
  return (
    <div className="w-full space-y-2">
      {matches.map((match) => (
        <MatchCard key={match.fixture.id} match={match} />
      ))}
    </div>
  )
}

export default MatchList