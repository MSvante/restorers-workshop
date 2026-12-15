(async () => {
  const sl = ms => new Promise(r => setTimeout(r, ms));
  const $ = id => document.getElementById(id);
  let log = [];
  for (let round = 0; round < 15; round++) {
    const sp = [...document.querySelectorAll('#map .spot.open')].filter(s => !s.disabled);
    if (!sp.length) break;
    sp[0].click(); await sl(700);
    if ($('play').hidden) { log.push('no play'); break; }
    if (round === 0) log.push('ptitle=' + $('ptitle').textContent + ' back=' + $('back').textContent);
    for (let k = 0; k < 4 && !$('play').hidden; k++) { $('skip').click(); await sl(300); }
    log.push('card:' + $('cardtitle').textContent + ' | ' + [...document.querySelectorAll('#cardbody .reward')].map(e => e.textContent).join(' / '));
    if (document.querySelector('#cardok').textContent.includes('travel')) { log.push('ok=' + $('cardok').textContent); return log.join('\n'); }
    $('cardok').click(); await sl(400);
  }
  return log.join('\n');
})()
