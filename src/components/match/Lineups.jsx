function Lineups({ lineups, match }) {
  if (!lineups || lineups.length < 2) return null

  const [home, away] = lineups
  const playersData = match?.players || []

  // 🔥 normalizar nombres
  const normalize = (str) =>
    str
      ?.toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")

  // 🔥 obtener foto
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

  // 🔥 obtener rating
  const getPlayerRating = (playerName) => {
    const target = normalize(playerName)

    for (const team of playersData) {
      for (const p of team.players) {
        const apiName = normalize(p.player.name)

        if (apiName.includes(target) || target.includes(apiName)) {
          return Number(p.statistics?.[0]?.games?.rating) || null
        }
      }
    }

    return null
  }

  // 🔥 mejor rating del partido
  const getBestRating = () => {
    let best = 0

    for (const team of playersData) {
      for (const p of team.players) {
        const rating = Number(p.statistics?.[0]?.games?.rating)
        if (!isNaN(rating) && rating > best) best = rating
      }
    }

    return best
  }

  const bestRating = getBestRating()

  // ✂️ nombre corto
  const formatName = (name) => {
    if (!name) return ""

    const particles = [
      "de", "del", "da", "dos", "das",
      "van", "von", "di", "le", "la"
    ]

    const parts = name.trim().split(/\s+/)

    if (parts.length === 1) return parts[0]

    const prev = parts.at(-2)?.toLowerCase()

    if (particles.includes(prev)) {
      return `${parts.at(-2)} ${parts.at(-1)}`
    }

    return parts.at(-1)
  }

  const buildRows = (team) => {
    const rows = {}

    team.startXI.forEach(({ player }) => {
      if (!player.grid) return

      const [row] = player.grid.split(":").map(Number)

      if (!rows[row]) rows[row] = []
      rows[row].push(player)
    })

    return rows
  }

  const homeRows = buildRows(home)
  const awayRows = buildRows(away)

  const getMaxRow = (rows) =>
    Math.max(...Object.keys(rows).map(Number))

  const homeMax = getMaxRow(homeRows)
  const awayMax = getMaxRow(awayRows)

  const renderTeam = (rows, maxRow, isAway, team) => {
    return Object.entries(rows).map(([rowStr, players]) => {
      const row = Number(rowStr)

      const adjustedRow = isAway
        ? (maxRow - row + 1)
        : row

      players.sort((a, b) => {
        const colA = Number(a.grid.split(":")[1])
        const colB = Number(b.grid.split(":")[1])
        return colA - colB
      })

      return players.map((player, index) => {
        const total = players.length

        const isGoalkeeper = player.pos === "G"

        const bgColor = isGoalkeeper
          ? team.team.colors.goalkeeper.primary
          : team.team.colors.player.primary

        const photo = getPlayerPhoto(player.name)
        const rating = getPlayerRating(player.name)

        const isBestPlayer = rating === bestRating

        return (
          <div
            key={player.id}
            className="absolute text-xs"
            style={{
              top: `${
                isAway
                  ? 50 + (adjustedRow / (maxRow + 1)) * 50
                  : (adjustedRow / (maxRow + 1)) * 50
              }%`,
              left: `${((index + 1) / (total + 1)) * 100}%`,
              transform: "translate(-50%, -50%)"
            }}
          >
            <div className="flex flex-col items-center text-white w-16">

              {/* FOTO + RATING */}
              <div className="relative w-11 h-11">
                <img
                  src={photo || "/default-player.png"}
                  alt={player.name}
                  className="w-11 h-11 rounded-full object-cover border-2"
                  style={{
                    borderColor: isBestPlayer
                      ? "#38bdf8"
                      : `#${bgColor}`
                  }}
                />

                <div
                  className="absolute -bottom-1 -right-1 text-[10px] px-1 rounded-full text-white"
                  style={{
                    backgroundColor: isBestPlayer
                      ? "#38bdf8"
                      : rating >= 7
                      ? "#16a34a"
                      : rating >= 6
                      ? "#eab308"
                      : "#dc2626"
                  }}
                >
                  {rating ? rating.toFixed(1) : "-"}
                </div>
              </div>

              {/* NOMBRE */}
              <div className="mt-1 text-[13px] text-center leading-tight text-black font-semibold">
                {formatName(player.name)}
              </div>

            </div>
          </div>
        )
      })
    })
  }

  return (
    <div className="p-4">

      

      <div className="relative bg-green-500 rounded-2xl w-full max-w-[440px] aspect-[2/3] mx-auto overflow-hidden">

        {/* textura césped */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle,white_1px,transparent_1px)] bg-[size:18px_18px]" />

        {/* borde cancha */}
        <div className="absolute inset-2 border-2 border-white rounded-xl" />

        {/* línea mitad */}
        <div className="absolute top-1/2 left-2 right-2 h-[1px] bg-white" />

        {/* círculo central */}
        <div className="absolute top-1/2 left-1/2 w-24 h-24 border-2 border-white rounded-full transform -translate-x-1/2 -translate-y-1/2" />

        {/* punto central */}
        <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-white rounded-full transform -translate-x-1/2 -translate-y-1/2" />

        {/* área grande superior */}
        <div className="absolute top-2 left-1/2 w-44 h-28 border-2 border-white transform -translate-x-1/2" />

        {/* área chica superior */}
        <div className="absolute top-2 left-1/2 w-24 h-14 border-2 border-white transform -translate-x-1/2" />

        {/* punto penal superior */}
        <div className="absolute top-[90px] left-1/2 w-2 h-2 bg-white rounded-full transform -translate-x-1/2" />

        {/* área grande inferior */}
        <div className="absolute bottom-2 left-1/2 w-44 h-28 border-2 border-white transform -translate-x-1/2" />

        {/* área chica inferior */}
        <div className="absolute bottom-2 left-1/2 w-24 h-14 border-2 border-white transform -translate-x-1/2" />

        {/* punto penal inferior */}
        <div className="absolute bottom-[90px] left-1/2 w-2 h-2 bg-white rounded-full transform -translate-x-1/2" />

        {/* equipo local */}
        {renderTeam(homeRows, homeMax, false, home)}

        {/* equipo visitante */}
        {renderTeam(awayRows, awayMax, true, away)}

      </div>
    </div>
  )
}

export default Lineups