export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*")
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS")
  res.setHeader("Access-Control-Allow-Headers", "Content-Type")

  if (req.method === "OPTIONS") {
    return res.status(200).end()
  }

  try {
    const response = await fetch("http://91.190.102.178:30120/dynamic.json", {
      headers: {
        "User-Agent": "Mozilla/5.0",
        "Accept": "application/json"
      }
    })

    if (!response.ok) {
      throw new Error(`Servidor respondeu com status ${response.status}`)
    }

    const data = await response.json()

    return res.status(200).json({
      online: true,
      players: data.clients || 0,
      maxPlayers: data.sv_maxclients || 0,
      hostname: data.hostname || "Servidor FiveM"
    })
  } catch (error) {
    return res.status(200).json({
      online: false,
      players: 0,
      maxPlayers: 0,
      hostname: "Servidor offline",
      error: error.message
    })
  }
}
