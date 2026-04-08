module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  try {
    const r = await fetch('https://api-web.nhle.com/v1/standings/now');
    res.json(await r.json());
  } catch (e) { res.status(500).json({ error: e.message }); }
};
