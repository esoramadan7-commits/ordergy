// Idle CPU of the courier home (real client code, stub server). Usage: [OG_APPS_DIR=...] node tools/perf/cpu.js [runs] [seconds]
const L = require('../test/lib');
(async () => {
  const runs = Number(process.argv[2] || 3), secs = Number(process.argv[3] || 8), out = [];
  for (let r = 0; r < runs; r++) {
    const t = await L.open(); const cdp = await t.page.context().newCDPSession(t.page); await cdp.send('Performance.enable');
    await L.loginCourier(t); await L.homeReady(t); await t.page.waitForTimeout(2500);
    const m = async () => Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(x => [x.name, x.value]));
    const a = await m(); await t.page.waitForTimeout(secs * 1000); const b = await m();
    out.push({ script_ms_per_s: +((b.ScriptDuration - a.ScriptDuration) * 1000 / secs).toFixed(1), task_ms_per_s: +((b.TaskDuration - a.TaskDuration) * 1000 / secs).toFixed(1), layout_per_s: +((b.LayoutCount - a.LayoutCount) / secs).toFixed(1), style_recalc_per_s: +((b.RecalcStyleCount - a.RecalcStyleCount) / secs).toFixed(1) });
    await t.close();
  }
  const med = k => out.map(o => o[k]).sort((x, y) => x - y)[Math.floor(out.length / 2)];
  console.log(JSON.stringify({ runs, median: { script_ms_per_s: med('script_ms_per_s'), task_ms_per_s: med('task_ms_per_s'), layout_per_s: med('layout_per_s'), style_recalc_per_s: med('style_recalc_per_s') }, all: out }));
})();
