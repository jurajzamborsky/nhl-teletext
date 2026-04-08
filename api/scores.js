module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const NHL = 'https://api-web.nhle.com/v1';
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  try {
    let r = await fetch(`${NHL}/score/${today}`);
    let data = await r.json();
    const hasAction = (data.games || []).some(g => ['LIVE','CRIT','OFF','FINAL'].includes(g.gameState));
    if (!hasAction) { r = await fetch(`${NHL}/score/${yesterday}`); data = await r.json(); data._date = yesterday; }
    else { data._date = today; }
    res.json(data);
  } catch (e) { res.status(500).json({ error: e.message }); }
};
