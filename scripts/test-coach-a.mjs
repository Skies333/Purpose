/* node scripts/test-coach-a.mjs */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { execFileSync } from 'node:child_process';
const src = (file) => readFileSync(new URL('../src/' + file, import.meta.url), 'utf8');
const app = src('app.js');
const fragment = (start, end) => app.slice(app.indexOf(start), app.indexOf(end, app.indexOf(start)));
const manifest = runInNewContext(src('coach-a-index.js') + '\nCOACH_A_INDEX;');
const { sizes, absent } = runInNewContext([
  'const window={};const requestAnimationFrame=()=>{};const S={};',
  src('engine.js'), src('data.js'), src('gym.js'), src('coach-a-index.js'),
  fragment('const isGymEx', 'const STAGE_TXT'), fragment('function warmFor', 'const kg'),
  fragment('const lvl', 'const amtTxt'), fragment('function coachTarget', 'function coachStep'), `
    const missing = new Set();
    function check(s) {
      if (!COACH_A_INDEX['moves:' + s.ex]) missing.add('exercício ' + s.ex);
      if (coachTarget(s)[0] === 'cues:look') missing.add([s.ex,s.mode,s.amt,s.side].join(':'));
    }
    for (const w of WORKOUTS) for (const l of LEVELS) plan(w,l).items.forEach(check);
    for (const [ex,t,side] of [...Object.values(WARMUPS).flatMap(w=>w.items),...COOLDOWN])
      check({ex,mode:'t',amt:side?t/2:t,side});
    ({sizes:[WORKOUTS.length,LEVELS.length,Object.keys(EX).length],absent:[...missing]});
  `,
].join('\n'));
assert.equal(absent.length, 0, 'Objetivos por gravar: ' + absent.join(', '));
console.log('Cobertura de treinos, níveis e exercícios:', sizes.join(' / '));

for (const bank of ['cues','moves','targets']) {
  const file = new URL('../audio/coach-a/' + bank + '.mp3', import.meta.url).pathname;
  const seconds = +execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',file]);
  const entries = Object.entries(manifest).filter(([k])=>k.startsWith(bank + ':'));
  assert.ok(entries.length && seconds > 0);
  for (const [, [start,dur]] of entries) assert.ok(start >= 0 && dur > 0 && start + dur <= seconds);
}

const started = [], stopped = [];
const fetches = [], gates = new Map();
class FakeAudioContext {
  state = 'running'; sampleRate = 100;
  resume() { return Promise.resolve(); }
  decodeAudioData() { return Promise.resolve({getChannelData: () => new Float32Array(40000).fill(.25)}); }
  createBuffer(_, length) { const data = new Float32Array(length); return {getChannelData: () => data}; }
  createBufferSource() { const n = {connect(){},disconnect(){},start(){started.push(n);},stop(){stopped.push(n);}}; return n; }
}
const coach = runInNewContext(src('coach-a-index.js') + '\n' + src('coach-a.js') + '\nCoachA;',{
  window:{AudioContext: FakeAudioContext}, document:{baseURI:'https://test.invalid/Purpose/'}, URL,
  fetch(url) { const bank = url.pathname; fetches.push(bank); return new Promise(resolve=>gates.set(bank,resolve)); },
});
const reply = key => gates.get('/Purpose/audio/coach-a/'+key+'.mp3')({ok:true,arrayBuffer:()=>Promise.resolve(new ArrayBuffer(8))});
const immediate = coach.play(['cues:preview']); coach.stop(); reply('cues'); await immediate;
assert.equal(started.length,0,'Uma amostra cancelada não deve tocar depois do carregamento');
const exercise = coach.play(['moves:pushup','targets:r-12']); reply('moves'); reply('targets'); await exercise;
assert.equal(started.length,1,'Exercício e quantidade devem tocar juntos');
const oldNode = started[0]; await coach.play(['cues:ten']);
assert.equal(stopped[0], oldNode);
coach.stop(); assert.equal(stopped.length,2);
assert.equal(fetches.length,3,'Cada pacote só deve ser carregado uma vez');
console.log('Reprodução, troca de aviso e cancelamento: OK');
