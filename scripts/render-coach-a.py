"""Generate Purpose's pt-PT Coach A packs (Piper 1.5+, numpy, Node and FFmpeg).
Usage: python scripts/render-coach-a.py MODEL.onnx [APPROVED_PREVIEW_CLIP_DIR]
The optional folder preserves the cue performances from the approved demo.
"""
import json
import re
import subprocess as sp
import sys
import wave
from pathlib import Path
import numpy as np
from piper import PiperVoice, SynthesisConfig

root = Path(__file__).resolve().parents[1]
src = root / 'src'
out = root / 'audio' / 'coach-a'
out.mkdir(parents=True, exist_ok=True)
rate = 22050
v = PiperVoice.load(sys.argv[1])
approved = Path(sys.argv[2]) if len(sys.argv) > 2 else None
ex = json.loads(sp.check_output(['node'], text=True, input='const window = {}; const requestAnimationFrame = () => {};\n'
    + '\n'.join((src / f).read_text() for f in ('engine.js','data.js','gym.js'))
    + '\nconsole.log(JSON.stringify(Object.fromEntries(Object.entries(EX).map(([id,e])=>[id,e.name]))));'))
cores = {
    'preview': 'Bora, vamos a isto! Flexões, quinze repetições. Força!',
    'warm': 'Bora treinar! Começamos com o aquecimento.',
    'ready': 'Vamos a isto! Primeiro exercício:',
    'warmed': 'Aquecimento feito. Prepara-te para',
    'rest': 'Boa! Respira. A seguir:',
    'set-rest': 'Boa série! Respira e recupera.',
    'round-rest': 'Boa volta! Recupera. A seguir:',
    'cool': 'Boa! Vamos alongar e recuperar.',
    'last-set': 'Última série! Bora!',
    'half': 'É isso! Já vais a meio.',
    'ten': 'Últimos dez! Aguenta! Até ao fim!',
    'prepare': 'Vamos voltar. Em posição!',
    'switch': 'Troca de lado! Mantém a posição.',
    'finish': 'Boa! Já está. Treino feito!',
    'record': 'Boa! Novo recorde pessoal!',
    'medal': 'E ganhaste uma medalha!',
    'look': 'Segue o objetivo que está no ecrã.',
}
fixed = {'half', 'ten', 'prepare', 'switch', 'finish'}
relaxed = {'set-rest','rest','round-rest','cool','finish'}
amounts = {'max': 'Faz o máximo de repetições que conseguires.'}
amin = list(range(5, 301, 5))
for n in range(2, 101, 2):
    for k, s in [('r',''), ('r-side',' por lado'), ('r-leg',' por perna')]:
        amounts[f'{k}-{n}'] = f'{n} repetições{s}.'
for n in amin:
    for k, s in [('t',''), ('t-side',' de cada lado')]:
        amounts[f'{k}-{n}'] = f'{n} segundos{s}.'
def samples(key, phrase):
    if approved and key in fixed:
        path = approved / (key + '.mp3')
        return np.frombuffer(sp.check_output(['ffmpeg','-v','error','-i',str(path),'-ar',str(rate),'-ac','1','-f','s16le','-']), dtype='<i2')
    speed = 1.01 if key in relaxed else .89
    cfg = SynthesisConfig(length_scale=speed, noise_scale=.5, noise_w_scale=.333)
    data = np.concatenate([np.frombuffer(c.audio_int16_bytes, dtype='<i2') for c in v.synthesize(phrase, syn_config=cfg)]).astype(float)/32768
    signal = np.flatnonzero(abs(data) > .008)
    if not len(signal): raise ValueError(f'Silent clip: {key}')
    data = data[max(0, signal[0]-400): min(len(data), signal[-1]+620)]
    rms = np.sqrt(np.mean(data ** 2))
    data *= min(.125/rms, .9/max(abs(data)))
    fade = min(90, len(data)//2)
    data[:fade] *= np.linspace(0,1,fade)
    data[-fade:] *= np.linspace(1,0,fade)
    return (data*32767).astype('<i2')

manifest = {}
def pack(bank, items):
    offset = 0
    data = bytearray()
    for key, phrase in items.items():
        clip = samples(key if bank == 'cues' else bank + '-' + key, phrase)
        gap = round(rate * .085)
        data.extend(clip.tobytes())
        data.extend(bytes(gap * 2))
        manifest[bank + ':' + key] = [round(offset/rate,5), round(len(clip)/rate,5)]
        offset += len(clip) + gap
    sp.run(['ffmpeg','-y','-v','error','-f','s16le','-ar',str(rate),'-ac','1','-i','-',
        '-codec:a','libmp3lame','-b:a','48k',str(out/(bank+'.mp3'))], input=data, check=True)
    sp.run(['ffmpeg','-v','error','-xerror','-i',str(out/(bank+'.mp3')),'-f','null','-'], check=True)
    print(bank, len(items), round(offset/rate), 'seconds', flush=True)

pack('cues', cores)
pack('moves', {k: re.sub(r'[+&]', ' e ', n).strip('.') + '.' for k,n in ex.items()})
pack('targets', amounts)
(src/'coach-a-index.js').write_text('// Gerado por scripts/render-coach-a.py.\nconst COACH_A_INDEX = '+json.dumps(manifest,ensure_ascii=False,separators=(',',':'))+';\n', encoding='utf-8')
