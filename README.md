# purpose

App web de treino para casa e ginásio, com bonecos animados a demonstrar cada exercício, temporizador com voz, plano semanal, registo de cargas, medalhas e progresso.

**Abrir:** https://skies333.github.io/purpose/

No telemóvel, adiciona ao ecrã principal (Safari › Partilhar › Adicionar ao ecrã principal) para abrir em ecrã inteiro, como uma app.

## O que tem

- Modo **Em casa** (sem equipamento) e **Ginásio** (barras, halteres e máquinas)
- 16 treinos e mais de 50 exercícios animados
- Temporizador com voz em português, som de fim de exercício e tempo-limite nas repetições
- Aquecimento e alongamento automáticos
- Registo de cargas e recordes pessoais no ginásio
- Plano semanal, progresso, peso corporal e 22 medalhas
- Calculadora de proteína, calorias e água

O progresso fica guardado no navegador de cada pessoa.

## Estrutura

| Pasta / ficheiro | O que é |
| --- | --- |
| `index.html` | A app completa (gerada a partir de `src/`) |
| `manifest.webmanifest`, `icon-*.png` | Ícone e modo ecrã inteiro no telemóvel |
| `src/` | Código-fonte: motor de animação, exercícios, treinos e app |
| `brand/` | Logo em SVG e PNG, ícone e versões animadas (MP4, GIF, SVG) |

Para alterar a app, edita os ficheiros em `src/` e corre:

```
python3 src/build.py
```

### Coach A (português de Portugal)

Em **Conta → Definições → Som e voz → Escolher a voz**, selecione **Coach A**.
O botão de reprodução permite ouvir uma amostra sem alterar a seleção.
A preferência é guardada neste dispositivo; a voz original e o idioma inglês
continuam disponíveis. O interruptor de voz desliga os avisos sem desligar os sons.

Os três pacotes MP3 (avisos, nomes dos exercícios, objetivos) são entregues pelo
próprio site e carregados apenas ao usar o Coach A. Novos exercícios exigem que
se regenere o índice e os áudios antes de publicar; até lá, as quantidades e os
avisos continuam disponíveis. Valores fora da gama pré-gerada são mostrados no
ecrã e a voz remete para esse objetivo, sem mudar para a voz do dispositivo.
O código da app não usa chaves nem um serviço de síntese de voz em produção.

Para regenerar: `python3 scripts/render-coach-a.py /caminho/tugao.onnx`, depois
`python3 src/build.py`. Ver o [cartão do modelo Piper Tugão](https://huggingface.co/rhasspy/piper-voices/blob/main/pt/pt_PT/tug%C3%A3o/medium/MODEL_CARD)
(dataset CC0). O script aceita como segundo argumento a pasta dos cinco
avisos originais do teste aprovado, para preservar as mesmas gravações.
