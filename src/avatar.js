/* ===== Boneco do perfil (Personas by Draftbit, CC BY 4.0, via DiceBear) ===== */
const AVO = {
  hair: ['buzzcut', 'fade', 'shortCombover', 'sideShave', 'mohawk', 'curlyHighTop', 'curly', 'cap', 'beanie', 'bald', 'balding', 'shortComboverChops', 'long', 'extraLong', 'bobCut', 'bobBangs', 'curlyBun', 'straightBun', 'bunUndercut', 'pigtails'],
  eyes: ['open', 'happy', 'wink', 'sunglasses', 'glasses'],
  mouth: ['smile', 'bigSmile', 'smirk', 'lips'],
  beard: ['none', 'shadow', 'goatee', 'soulPatch', 'beardMustache', 'pyramid', 'walrus'],
  outfit: ['tank', 'tee', 'hoodie'],
  acc: ['none', 'band', 'phones', 'towel', 'medal'],
  skin: ['eeb4a4', 'e7a391', 'e5a07e', 'd78774', 'b16a5b', '92594b', '623d36'],
  hc: ['362c47', '6c4545', 'f29c65', 'f27d65', 'e15c66', 'e16381', 'dee1f5'],
  cloth: ['d6f53d', '1c1f18', 'ffffff', '456dff', 'e24553', '7555ca', '54d7c7', 'f3b63a', 'f55d81', '6dbb58']
};
const AV_LBL = { hair: ['Cabelo', 'Hair'], eyes: ['Olhos', 'Eyes'], mouth: ['Boca', 'Mouth'], beard: ['Barba', 'Beard'], outfit: ['Roupa', 'Outfit'], acc: ['Acessório', 'Extra'], skin: ['Pele', 'Skin'], hc: ['Cor do cabelo', 'Hair colour'], cloth: ['Cor da roupa', 'Outfit colour'] };
const AV_NAMES = { outfit: { tank: ['Camisola de alças', 'Tank top'], tee: ['T-shirt', 'T-shirt'], hoodie: ['Camisola com capuz', 'Hoodie'] }, acc: { none: ['Nenhum', 'None'], band: ['Fita na testa', 'Headband'], phones: ['Auscultadores', 'Headphones'], towel: ['Toalha', 'Towel'], medal: ['Medalha', 'Medal'] }, beard: { none: ['Sem barba', 'None'] } };
function avHash(s) { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function avRandom(seed) {
  let x = seed == null ? (Math.random() * 4294967296) >>> 0 : avHash(seed);
  const r = n => { x = (Math.imul(x ^ (x >>> 15), 2246822507) + 3266489909) >>> 0; return x % n; };
  const o = {}; for (const k in AVO) o[k] = AVO[k][r(AVO[k].length)];
  if (r(3)) o.beard = 'none'; if (o.acc === 'medal' && r(2)) o.acc = 'band';
  return o;
}
function avCfg() { const a = S.avatar; return a && a.hair ? a : avRandom(S.name || 'purpose'); }
const AV_CACHE = new Map();
function avatarSvg(o) {
  o = o || avCfg(); const key = JSON.stringify(o); if (AV_CACHE.has(key)) return AV_CACHE.get(key);
  const sk = o.skin, cc = o.cloth;
  let s = window.mkPersona({ seed: 'p', body: ['squared'], hair: [o.hair], hairColor: [o.hc], eyes: [o.eyes], mouth: [o.mouth], skinColor: [sk], clothingColor: [cc], nose: ['smallRound'], facialHair: o.beard !== 'none' ? [o.beard] : undefined, facialHairProbability: o.beard !== 'none' ? 100 : 0 });
  s = s.replace(/<metadata[\s\S]*?<\/metadata>/, '');
  let p = '';
  if (o.outfit === 'tank') p += `<path d="M11.5 64v-6.4c0-3.8 2.6-6.6 6.3-7.4L26 49h12l8.2 1.2c3.7.8 6.3 3.6 6.3 7.4V64Z" fill="#${sk}"/><path d="M13.2 55.6c1.4-1.5 3.4-2.1 5.6-1.6M50.8 55.6c-1.4-1.5-3.4-2.1-5.6-1.6" stroke="#000" stroke-opacity=".13" stroke-width=".8" stroke-linecap="round" fill="none"/><path d="M21.4 64V54.6c0-2.6.5-4.5 1.4-5.6H26c.7 3 3 4.9 6 4.9s5.3-1.9 6-4.9h3.2c.9 1.1 1.4 3 1.4 5.6V64Z" fill="#${cc}"/>`;
  if (o.outfit === 'hoodie') p += `<path d="M13 64v-7.4c0-3.6 2.4-6 5.8-6.6l5.4-.9c1.8 3.6 4.6 5.4 7.8 5.4s6-1.8 7.8-5.4l5.4.9c3.4.6 5.8 3 5.8 6.6V64Z" fill="#${cc}"/><path d="M24.2 49.1c1.8 3.6 4.6 5.4 7.8 5.4s6-1.8 7.8-5.4" stroke="#000" stroke-opacity=".2" stroke-width="1.4" fill="none"/><path d="M29.5 55v4.6M34.5 55v4.6" stroke="#${cc === 'ffffff' ? '1c1f18' : 'ffffff'}" stroke-opacity=".75" stroke-width=".7" stroke-linecap="round"/><path d="M24 64v-2.4c0-1 .8-1.6 1.7-1.6h12.6c.9 0 1.7.6 1.7 1.6V64Z" fill="#000" fill-opacity=".1"/>`;
  const capHair = o.hair === 'cap' || o.hair === 'beanie';
  if (o.acc === 'band' && !capHair) { const bc = cc === 'd6f53d' ? 'ffffff' : 'd6f53d'; p += `<path d="M17.3 21.6Q32 17.4 46.7 21.6L46.9 25.6Q32 21.4 17.1 25.6Z" fill="#${bc}"/><path d="M17.2 23.6Q32 19.4 46.8 23.6" stroke="#000" stroke-opacity=".12" stroke-width=".6" fill="none"/>`; }
  if (o.acc === 'phones') p += `<path d="M16.2 27C15.5 15 23 9.6 32 9.6S48.5 15 47.8 27" stroke="#1c1f18" stroke-width="2.2" fill="none" stroke-linecap="round"/><rect x="13" y="23.4" width="5.6" height="8.8" rx="2.5" fill="#1c1f18"/><rect x="45.4" y="23.4" width="5.6" height="8.8" rx="2.5" fill="#1c1f18"/><rect x="14.3" y="25" width="1.6" height="5.6" rx=".8" fill="#d6f53d"/><rect x="48.1" y="25" width="1.6" height="5.6" rx=".8" fill="#d6f53d"/>`;
  if (o.acc === 'towel') p += `<path d="M38.6 49.6c3.6-.4 7.6.4 10.2 2.6l1.6 1.4V64h-7l-1.4-8.6c-.5-2.5-2-4.4-3.4-5.8Z" fill="#fff"/><path d="M44.2 57.5l1.8-.3M44.8 60.2l1.8-.3" stroke="#${cc === 'd6f53d' ? '456dff' : 'd6f53d'}" stroke-width="1.1" stroke-linecap="round"/><path d="M38.6 49.6c1.4 1.4 2.9 3.3 3.4 5.8L43.4 64" stroke="#000" stroke-opacity=".1" stroke-width=".7" fill="none"/>`;
  if (o.acc === 'medal') p += `<path d="M27 49.5l5 8 5-8" stroke="#e24553" stroke-width="1.6" fill="none"/><circle cx="32" cy="59.6" r="2.7" fill="#f3b63a"/><circle cx="32" cy="59.6" r="1.4" fill="#fff" fill-opacity=".35"/>`;
  s = s.replace('</svg>', p + '</svg>').replace('<svg ', '<svg aria-hidden="true" ');
  AV_CACHE.set(key, s); return s;
}
