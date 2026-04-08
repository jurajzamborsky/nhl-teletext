module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  try {
    const r = await fetch('https://api-web.nhle.com/v1/skater-stats-leaders/current?categories=points&limit=100');
    res.json(await r.json());
  } catch (e) { res.status(500).json({ error: e.message }); }
};
