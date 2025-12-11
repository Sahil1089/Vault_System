
function generate() {
const pool = buildPool();
if (pool.length === 0) return;
let pwd = '';
const arr = new Uint32Array(len);
crypto.getRandomValues(arr);
for (let i = 0; i < len; i++) {
pwd += pool[arr[i] % pool.length];
}
setLast(pwd);
if (onGenerated) onGenerated(pwd);
}


async function copyAndClear(pwd) {
try {
await navigator.clipboard.writeText(pwd);
setTimeout(async () => {
try { await navigator.clipboard.writeText(''); } catch (e) { /* ignore */ }
}, 15000); // auto-clear after 15s
} catch (err) {
console.error('copy failed', err);
}
}


return (
<div className="generator">
<div>
<label>Length: {len}</label>
<input type="range" min={8} max={64} value={len} onChange={e => setLen(Number(e.target.value))} />
</div>
<div>
<label><input type="checkbox" checked={useLower} onChange={e => setUseLower(e.target.checked)} /> lower</label>
<label><input type="checkbox" checked={useUpper} onChange={e => setUseUpper(e.target.checked)} /> upper</label>
<label><input type="checkbox" checked={useNum} onChange={e => setUseNum(e.target.checked)} /> numbers</label>
<label><input type="checkbox" checked={useSym} onChange={e => setUseSym(e.target.checked)} /> symbols</label>
<label><input type="checkbox" checked={excludeLookAlike} onChange={e => setExcludeLookAlike(e.target.checked)} /> exclude look-alikes</label>
</div>
<div>
<button onClick={generate}>Generate</button>
{last && (
<>
<input readOnly value={last} style={{ width: 420 }} />
<button onClick={() => copyAndClear(last)}>Copy (auto-clear 15s)</button>
</>
)}
</div>
</div>
);



