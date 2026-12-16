/* Coach A: gravações pt-PT pré-geradas, servidas pelo próprio GitHub Pages. */
const CoachA = (() => {
  const buffers = new Map(), pending = new Map();
  let context, active, ticket = 0;
  function bank(id) {
    if (!pending.has(id)) {
      pending.set(id, fetch(new URL('audio/coach-a/' + id + '.mp3?v=1', document.baseURI))
        .then(res => { if (!res.ok) throw new Error('Coach A: HTTP ' + res.status); return res.arrayBuffer(); })
        .then(raw => context.decodeAudioData(raw))
        .then(buffer => { buffers.set(id, buffer); return buffer; })
        .catch(err => { pending.delete(id); throw err; }));
    }
    return pending.get(id);
  }
  function prepare(full = true) {
    if (!context) {
      const Context = window.AudioContext || window.webkitAudioContext;
      if (!Context) return Promise.reject(new Error('AudioContext indisponível'));
      try { context = new Context({ sampleRate: 22050 }); }
      catch (_) { context = new Context(); }
    }
    const resume = context.state !== 'running' ? context.resume() : Promise.resolve();
    return Promise.all([resume, ...(full ? ['cues','moves','targets'] : ['cues']).map(bank)]);
  }
  function stop() {
    ticket++;
    if (active) { try { active.stop(); } catch (_) {} active.disconnect(); active = null; }
  }
  async function play(keys, onError) {
    stop();
    const id = ticket;
    try {
      const entries = keys.filter(k => Object.hasOwn(COACH_A_INDEX, k))
        .map(k => [k.split(':')[0], ...COACH_A_INDEX[k]]);
      if (entries.length === 0) return;
      const banks = [...new Set(entries.map(([name]) => name))];
      if (!context || context.state !== 'running' || banks.some(name => !buffers.has(name))) {
        await Promise.all([prepare(false), ...banks.filter(name => name !== 'cues').map(bank)]);
      }
      if (id !== ticket) return;
      // Uma só faixa por aviso: o áudio não se sobrepõe nem faz trocas de ficheiro durante a frase.
      const rate = context.sampleRate, gap = Math.round(rate * .105);
      const n = entries.reduce((sum, e) => sum + Math.round(e[2] * rate) + gap, 0);
      if (!n) return;
      const clip = context.createBuffer(1, n, rate), data = clip.getChannelData(0);
      let offset = 0;
      for (const [name, start, duration] of entries) {
        const from = Math.round(start * rate), length = Math.round(duration * rate);
        data.set(buffers.get(name).getChannelData(0).subarray(from, from + length), offset);
        offset += length + gap;
      }
      const node = context.createBufferSource();
      node.buffer = clip; node.connect(context.destination); active = node;
      node.onended = () => { if (node === active) { node.disconnect(); active = null; } };
      node.start();
    } catch (e) { if (id === ticket && onError) onError(e); }
  }
  return { prepare, play, stop };
})();
