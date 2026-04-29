function Substitutes({ lineups, match }) {
  if (!lineups || lineups.length < 2) return null

  const [home, away] = lineups
  const playersData = match?.players || []

  // 🔥 normalizar nombres
  const normalize = (str) =>
    str
      ?.toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")

  // 🔥 obtener foto (MISMA LÓGICA QUE LINEUPS)
  const getPlayerPhoto = (playerName) => {
    const target = normalize(playerName)

    for (const team of playersData) {
      for (const p of team.players) {
        const apiName = normalize(p.player.name)

        if (apiName.includes(target) || target.includes(apiName)) {
          return p.player.photo
        }
      }
    }

    return null
  }

  const renderTeam = (team, title) => (
    <div className="flex-1">
      <h3 className="text-center font-semibold mb-3 text-white">
        {title}
      </h3>

      <ul className="space-y-2">
        {team.substitutes?.map((p) => {
          const photo = getPlayerPhoto(p.player.name)

          return (
            <li
              key={p.player.id}
              className="flex items-center gap-3 bg-zinc-900/40 rounded-lg px-2 py-1"
            >
              {/* 📸 Foto (ahora sí funciona) */}
              <img
                src={photo || "/default-player.png"}
                alt={p.player.name}
                className="w-8 h-8 rounded-full object-cover"
              />

              <span className="text-sm font-bold w-6 text-white">
                {p.player.number}
              </span>

              <span className="flex-1 text-sm truncate text-white">
                {p.player.name}
              </span>

              <span className="text-xs opacity-60 text-white">
                {p.player.pos}
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )

  return (
    <div className="mt-4">
      <h2 className="text-center font-bold mb-4 text-white">
        Suplentes
      </h2>

      <div className="flex flex-col sm:flex-row gap-4">
        {renderTeam(home, home.team.name)}
        {renderTeam(away, away.team.name)}
      </div>
    </div>
  )
}

export default Substitutes