"""Junta os ficheiros de src/ num único index.html na raiz do repositório.
Uso: python3 src/build.py"""
from pathlib import Path
src = Path(__file__).parent
t = (src / 'template.html').read_text(encoding='utf-8')
for k, f in [('ENGINE', 'engine.js'), ('DATA', 'data.js'), ('GYM', 'gym.js'), ('CLOUD', 'cloud.js'), ('APP', 'app.js')]:
    code = (src / f).read_text(encoding='utf-8')
    if k == 'GYM': code += '\n' + (src / 'en.js').read_text(encoding='utf-8') + '\n' + (src / 'en-ui.js').read_text(encoding='utf-8')
    if k == 'APP': code = (src / 'avatar-lib.js').read_text(encoding='utf-8') + '\n' + (src / 'avatar.js').read_text(encoding='utf-8') + '\n' + (src / 'coach-a-index.js').read_text(encoding='utf-8') + '\n' + (src / 'coach-a.js').read_text(encoding='utf-8') + '\n' + code
    t = t.replace(f'/*{k}*/', code)
(src.parent / 'index.html').write_text(t, encoding='utf-8')
print('index.html atualizado')
