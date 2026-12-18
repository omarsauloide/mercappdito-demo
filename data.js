
/* ---------- Iconos ---------- */
const I = {
  menu:'<svg viewBox="0 0 24 24" fill="none"><path d="M4 6h16M4 12h11M4 18h16" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
  user:'<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="2.2"/><path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2.4"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
  pin:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none"><path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z" fill="#E4007C"/><circle cx="12" cy="10" r="2.6" fill="#fff"/></svg>',
  plus:'<svg viewBox="0 0 18 18" fill="none"><path d="M9 3v12M3 9h12" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
  back:'<svg viewBox="0 0 24 24" fill="none"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  close:'<svg viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none"><path d="M5 12.5l4.5 4.5L19 7" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  home:'<svg viewBox="0 0 24 24" fill="none"><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  basket:'<svg viewBox="0 0 24 24" fill="none"><path d="M5 9h14l-1.2 11H6.2z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 9V7a3 3 0 0 1 6 0v2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  orders:'<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="4" width="14" height="17" rx="3" stroke="currentColor" stroke-width="2"/><path d="M9 9h6M9 13h6M9 17h3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  map:'<svg viewBox="0 0 24 24" fill="none"><path d="M12 21s6-5.6 6-10.5A6 6 0 0 0 6 10.5C6 15.4 12 21 12 21z" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="10.5" r="2.2" stroke="currentColor" stroke-width="2"/></svg>',
  chat:'<svg viewBox="0 0 24 24" fill="none"><path d="M5 5h14v10H9l-4 4z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  shield:'<svg viewBox="0 0 24 24" fill="none"><path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  chart:'<svg viewBox="0 0 24 24" fill="none"><path d="M4 20V10M10 20V4M16 20v-7M21 20H3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  card:'<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="6" width="18" height="13" rx="3" stroke="currentColor" stroke-width="2"/><path d="M3 10h18M7 15h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  swap:'<svg viewBox="0 0 24 24" fill="none"><path d="M4 9h13l-3-3M20 15H7l3 3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  pos:'<svg viewBox="0 0 24 24" fill="none"><rect x="6" y="3" width="12" height="18" rx="2.5" stroke="currentColor" stroke-width="2"/><path d="M9 7h6M9 12h1M12 12h1M9 15h1M12 15h1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  sun:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><circle cx="12" cy="12" r="4.5" fill="#FFC928"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" stroke="#FFC928" stroke-width="2" stroke-linecap="round"/></svg>',
  sunset:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><path d="M3 17h18" stroke="#FF8A1F" stroke-width="2" stroke-linecap="round"/><path d="M6.5 17a5.5 5.5 0 0 1 11 0" fill="#FF8A1F"/><path d="M12 7v2M5 10l1.5 1.5M19 10l-1.5 1.5" stroke="#FF8A1F" stroke-width="2" stroke-linecap="round"/></svg>',
  moto:'<svg viewBox="0 0 150 92" fill="none"><path d="M6 84h138" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 10"/><circle cx="32" cy="70" r="14" fill="#2A1A24"/><circle cx="32" cy="70" r="6" fill="#fff"/><circle cx="116" cy="70" r="14" fill="#2A1A24"/><circle cx="116" cy="70" r="6" fill="#fff"/><path d="M32 70l24-22h40l20 22" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M96 48l8-20h12" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><rect x="36" y="18" width="34" height="30" rx="5" fill="#FFC928"/><path d="M36 26h34M46 18v30M58 18v30" stroke="#FF8A1F" stroke-width="3"/><circle cx="84" cy="22" r="9" fill="#fff"/><path d="M78 34h14l4 14H76z" fill="#fff"/></svg>'
};
let bagUid = 0;
function bagSVG(level){
  const id = 'bc'+(bagUid++); const h = Math.max(0, Math.min(1, level)) * 30;
  return `<svg viewBox="0 0 56 56" fill="none" aria-hidden="true"><defs><clipPath id="${id}"><path d="M8 20h40l-3.5 30h-33z"/></clipPath></defs>
  <path d="M19 20V13a5 5 0 0 1 10 0v7" stroke="#B0005F" stroke-width="3.2" stroke-linecap="round"/><path d="M27 20V12a5 5 0 0 1 10 0v8" stroke="#E4007C" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M8 20h40l-3.5 30h-33z" fill="#FFC2DF"/>
  <g clip-path="url(#${id})"><rect x="0" y="${50-h}" width="56" height="${h}" fill="#E4007C"/>
  ${[[10,3,'#FF8A1F'],[16,2,'#FFC928'],[21,5,'#FF5FA8'],[29,3,'#5DADEC'],[35,1.5,'#fff'],[39,3,'#8E4FD1'],[45,2,'#FFC928']].map(([x,w,c])=>`<rect x="${x}" y="${50-h}" width="${w}" height="${h}" fill="${c}" opacity=".95"/>`).join('')}</g>
  <path d="M8 20h40l-3.5 30h-33z" stroke="#B0005F" stroke-width="1.2" stroke-opacity=".45"/>
  <rect x="7" y="18.5" width="42" height="4" rx="2" fill="#B0005F"/><path d="M13 25l1.5 20" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/></svg>`;
}
/* ---------- Ilustraciones de producto ---------- */
const W = s => `<svg viewBox="0 0 72 72" fill="none" aria-hidden="true">${s}</svg>`;
const ILL = {
  jitomate:W('<circle cx="36" cy="40" r="22" fill="#E53935"/><ellipse cx="28" cy="33" rx="6" ry="4" fill="#fff" fill-opacity=".35"/><path d="M27 20l9 6 9-6-4 9h-10z" fill="#2E7D32"/><path d="M36 24v-7" stroke="#2E7D32" stroke-width="3" stroke-linecap="round"/>'),
  cebolla:W('<path d="M36 12c3 8 20 16 20 32a20 20 0 0 1-40 0c0-16 17-24 20-32z" fill="#F6E7D7"/><path d="M36 14c-6 12-10 20-10 30s4 18 10 20M36 14c6 12 10 20 10 30s-4 18-10 20" stroke="#D8B894" stroke-width="2"/><path d="M30 64h12" stroke="#B08D6B" stroke-width="3" stroke-linecap="round"/>'),
  serrano:W('<path d="M22 16c4 0 6 3 6 6 2 14 8 28 22 34 3 1 2 5-2 5-20 0-30-20-30-38 0-4 1-7 4-7z" fill="#2E9E44"/><path d="M25 18c-2-4 0-8 4-9" stroke="#6D4C41" stroke-width="3" stroke-linecap="round"/><path d="M26 28c1 10 5 20 13 26" stroke="#fff" stroke-opacity=".35" stroke-width="2.5" stroke-linecap="round"/>'),
  tomatillo:W('<circle cx="36" cy="42" r="19" fill="#8BC34A"/><path d="M16 36c2-14 12-22 20-22s18 8 20 22c-6-6-12-8-20-8s-14 2-20 8z" fill="#CFE0A0"/><path d="M36 14v-4" stroke="#6D8B3A" stroke-width="3" stroke-linecap="round"/><ellipse cx="29" cy="44" rx="4" ry="3" fill="#fff" fill-opacity=".3"/>'),
  ajo:W('<path d="M36 14c2 6 18 12 18 28a18 18 0 0 1-36 0c0-16 16-22 18-28z" fill="#FBF5EE" stroke="#E2D3C2" stroke-width="1.5"/><path d="M36 16c-5 10-8 18-8 26s3 14 8 16M36 16c5 10 8 18 8 26s-3 14-8 16M36 16v42" stroke="#E2D3C2" stroke-width="2"/><path d="M28 60h16" stroke="#C7B299" stroke-width="2.5" stroke-linecap="round"/>'),
  aguacate:W('<path d="M36 10c10 0 20 16 20 32a20 20 0 0 1-40 0c0-16 10-32 20-32z" fill="#33691E"/><path d="M36 15c8 0 15 13 15 27a15 15 0 0 1-30 0c0-14 7-27 15-27z" fill="#D4E8A8"/><circle cx="36" cy="46" r="9" fill="#8D5524"/><circle cx="33" cy="43" r="2.5" fill="#fff" fill-opacity=".35"/>'),
  mandarina:W('<circle cx="36" cy="40" r="21" fill="#FB8C00"/><circle cx="30" cy="34" r="1.5" fill="#E07A00"/><circle cx="42" cy="44" r="1.5" fill="#E07A00"/><circle cx="34" cy="50" r="1.5" fill="#E07A00"/><path d="M36 20c4-6 12-7 16-5-3 6-10 8-16 5z" fill="#43A047"/><ellipse cx="28" cy="34" rx="5" ry="3.5" fill="#fff" fill-opacity=".3"/>'),
  guayaba:W('<circle cx="36" cy="41" r="20" fill="#C6D84A"/><ellipse cx="29" cy="35" rx="5" ry="3.5" fill="#fff" fill-opacity=".35"/><path d="M32 22l4-5 4 5" stroke="#7C8F22" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'),
  limon:W('<ellipse cx="36" cy="40" rx="20" ry="17" fill="#7CB342"/><ellipse cx="29" cy="34" rx="5" ry="3" fill="#fff" fill-opacity=".35"/><path d="M54 36l5-3" stroke="#558B2F" stroke-width="3" stroke-linecap="round"/>'),
  platano:W('<path d="M14 24c4 22 22 34 44 28 3-1 3-5 0-5-18 2-30-8-36-25-1-3-8-2-8 2z" fill="#FFD54F"/><path d="M18 26c6 16 18 24 34 23" stroke="#F9A825" stroke-width="2"/><path d="M13 22l-2-5" stroke="#6D4C41" stroke-width="3" stroke-linecap="round"/>'),
  papa:W('<ellipse cx="36" cy="40" rx="22" ry="16" fill="#C9A06B"/><circle cx="28" cy="36" r="1.6" fill="#8D6E4A"/><circle cx="42" cy="44" r="1.6" fill="#8D6E4A"/><circle cx="45" cy="34" r="1.4" fill="#8D6E4A"/><ellipse cx="27" cy="33" rx="5" ry="3" fill="#fff" fill-opacity=".25"/>'),
  zanahoria:W('<path d="M22 22l30 8-26 30c-3 3-7 0-6-4z" fill="#FB8C00"/><path d="M28 34l6 2M26 44l5 1.5" stroke="#E65100" stroke-width="2" stroke-linecap="round"/><path d="M48 26c2-8 8-12 12-12M50 28c6-4 12-4 14-2M46 24c0-6-2-10-6-12" stroke="#43A047" stroke-width="3" stroke-linecap="round"/>'),
  guajillo:W('<path d="M20 18c4 0 6 3 7 6 3 14 10 26 23 31 3 1 2 5-2 5-20 0-30-18-32-36 0-4 1-6 4-6z" fill="#A3241A"/><path d="M23 20c-2-4 0-8 4-9" stroke="#6D8B3A" stroke-width="3" stroke-linecap="round"/><path d="M25 30c2 9 6 18 13 24" stroke="#fff" stroke-opacity=".25" stroke-width="2.5" stroke-linecap="round"/>'),
  ancho:W('<path d="M36 14c10 2 18 12 18 26 0 12-8 20-18 20S18 52 18 40c0-14 8-24 18-26z" fill="#4E1B14"/><path d="M36 14c-2-4 0-7 4-8" stroke="#6D8B3A" stroke-width="3" stroke-linecap="round"/><path d="M28 26c-3 8-3 18 2 26" stroke="#fff" stroke-opacity=".2" stroke-width="3" stroke-linecap="round"/>'),
  pepita:W('<path d="M20 60h32l4-30H16z" fill="#D7B98E"/><path d="M16 30c4-6 36-6 40 0" stroke="#B8946A" stroke-width="3"/><ellipse cx="30" cy="26" rx="5" ry="3" fill="#7CB342"/><ellipse cx="40" cy="24" rx="5" ry="3" fill="#8BC34A" transform="rotate(20 40 24)"/><ellipse cx="35" cy="20" rx="5" ry="3" fill="#689F38"/><path d="M24 44h24" stroke="#B8946A" stroke-width="2"/>'),
  cacahuate:W('<path d="M20 60h32l4-30H16z" fill="#D7B98E"/><path d="M16 30c4-6 36-6 40 0" stroke="#B8946A" stroke-width="3"/><path d="M28 18c-4 0-6 4-4 7 1 2 0 4 1 6 2 3 7 2 8-1 1-2 3-2 4-4 2-4-1-8-5-7-2 0-2-1-4-1z" fill="#C68B4E"/><path d="M24 44h24" stroke="#B8946A" stroke-width="2"/>'),
  comino:W('<rect x="22" y="22" width="28" height="38" rx="6" fill="#FFF3E0" stroke="#E0C9A6" stroke-width="2"/><rect x="20" y="14" width="32" height="10" rx="4" fill="#E4007C"/><rect x="26" y="34" width="20" height="14" rx="3" fill="#C68B4E"/><circle cx="30" cy="40" r="1.5" fill="#8D5524"/><circle cx="36" cy="43" r="1.5" fill="#8D5524"/><circle cx="41" cy="39" r="1.5" fill="#8D5524"/>'),
  oregano:W('<rect x="22" y="22" width="28" height="38" rx="6" fill="#F1F8E9" stroke="#C5D8A4" stroke-width="2"/><rect x="20" y="14" width="32" height="10" rx="4" fill="#2FA84F"/><path d="M30 46c2-6 8-8 12-8-2 6-8 8-12 8zM28 40c2-4 6-6 9-6-2 4-6 6-9 6z" fill="#558B2F"/>'),
  cilantro:W('<path d="M36 64V30M36 64l-10-26M36 64l10-26" stroke="#4CAF50" stroke-width="2.5" stroke-linecap="round"/><circle cx="36" cy="24" r="8" fill="#43A047"/><circle cx="24" cy="32" r="7" fill="#66BB6A"/><circle cx="48" cy="32" r="7" fill="#66BB6A"/><circle cx="30" cy="16" r="6" fill="#81C784"/><circle cx="43" cy="17" r="6" fill="#81C784"/><path d="M30 56h12" stroke="#E4007C" stroke-width="4" stroke-linecap="round"/>'),
  epazote:W('<path d="M36 64V22" stroke="#558B2F" stroke-width="2.5" stroke-linecap="round"/><path d="M36 30c-8-2-14 2-16 8 8 1 13-2 16-8zM36 30c8-2 14 2 16 8-8 1-13-2-16-8zM36 44c-8-2-13 2-15 7 7 1 12-2 15-7zM36 44c8-2 13 2 15 7-7 1-12-2-15-7zM36 22c-4-6-2-12 0-14 2 2 4 8 0 14z" fill="#7CB342"/><path d="M30 58h12" stroke="#E4007C" stroke-width="4" stroke-linecap="round"/>'),
  queso:W('<ellipse cx="36" cy="48" rx="24" ry="8" fill="#EDE3D3"/><path d="M12 36v12c0 4 11 8 24 8s24-4 24-8V36" fill="#FFFDF8"/><ellipse cx="36" cy="36" rx="24" ry="8" fill="#fff" stroke="#EDE3D3" stroke-width="2"/><circle cx="28" cy="35" r="2" fill="#EDE3D3"/><circle cx="42" cy="37" r="1.6" fill="#EDE3D3"/>'),
  crema:W('<path d="M22 24h28l-3 34a4 4 0 0 1-4 4H29a4 4 0 0 1-4-4z" fill="#fff" stroke="#E0D6C8" stroke-width="2"/><rect x="20" y="16" width="32" height="9" rx="4" fill="#5DADEC"/><rect x="25" y="36" width="22" height="12" rx="3" fill="#E3F2FD"/>'),
  huevo:W('<ellipse cx="28" cy="42" rx="12" ry="16" fill="#F3D9B1"/><ellipse cx="45" cy="44" rx="12" ry="16" fill="#FFF3E0" stroke="#EAD7BB" stroke-width="1.5"/><ellipse cx="24" cy="36" rx="3" ry="4" fill="#fff" fill-opacity=".45"/>'),
  lechuga:W('<path d="M36 60c-14 0-22-8-22-20 0-8 4-14 10-18 2-6 7-10 12-10s10 4 12 10c6 4 10 10 10 18 0 12-8 20-22 20z" fill="#8BC34A"/><path d="M36 60c-8 0-13-7-13-17s5-18 13-22c8 4 13 12 13 22s-5 17-13 17z" fill="#C5E1A5"/><path d="M36 24v34M36 36l-6-5M36 44l7-6" stroke="#689F38" stroke-width="2" stroke-linecap="round"/>'),
  manzana:W('<path d="M36 24c-4-4-18-4-20 10-2 14 8 26 14 26 3 0 4-2 6-2s3 2 6 2c6 0 16-12 14-26-2-14-16-14-20-10z" fill="#E53935"/><path d="M36 24c0-6 2-10 5-12" stroke="#6D4C41" stroke-width="3" stroke-linecap="round"/><path d="M38 18c4-6 11-6 14-4-3 5-9 7-14 4z" fill="#43A047"/><ellipse cx="26" cy="34" rx="4" ry="6" fill="#fff" fill-opacity=".3"/>'),
  moras:W('<path d="M14 40h44l-4 20H18z" fill="#E1F0FA" stroke="#9ECBE8" stroke-width="2"/><circle cx="26" cy="36" r="7" fill="#D81B60"/><circle cx="38" cy="34" r="7" fill="#3949AB"/><circle cx="48" cy="38" r="6" fill="#C2185B"/><circle cx="32" cy="42" r="6" fill="#5C6BC0"/><circle cx="44" cy="44" r="5" fill="#E53935"/><path d="M26 29l-3-4M26 29l3-4" stroke="#43A047" stroke-width="2" stroke-linecap="round"/>'),
  uva:W('<circle cx="30" cy="28" r="7" fill="#9CCC65"/><circle cx="42" cy="28" r="7" fill="#8BC34A"/><circle cx="24" cy="40" r="7" fill="#AED581"/><circle cx="36" cy="40" r="7" fill="#9CCC65"/><circle cx="48" cy="40" r="7" fill="#8BC34A"/><circle cx="30" cy="52" r="7" fill="#9CCC65"/><circle cx="42" cy="52" r="7" fill="#AED581"/><circle cx="36" cy="63" r="6" fill="#8BC34A"/><path d="M36 20v-8l6-2" stroke="#6D4C41" stroke-width="3" stroke-linecap="round"/>'),
  sandia:W('<path d="M10 30h52a26 26 0 0 1-52 0z" fill="#43A047"/><path d="M14 30h44a22 22 0 0 1-44 0z" fill="#F1F8E9"/><path d="M17 30h38a19 19 0 0 1-38 0z" fill="#EF5350"/><circle cx="28" cy="38" r="1.8" fill="#2A1A24"/><circle cx="36" cy="44" r="1.8" fill="#2A1A24"/><circle cx="44" cy="38" r="1.8" fill="#2A1A24"/>'),
  pina:W('<ellipse cx="36" cy="46" rx="15" ry="18" fill="#FFB300"/><path d="M24 36l24 20M24 50l20-16M30 30l18 16M22 44l10 10" stroke="#E08E00" stroke-width="1.6"/><path d="M36 28c-2-8-8-12-12-14 6 0 10 3 12 7 1-6 4-10 8-12-2 6-2 10-3 14 3-3 8-4 11-3-5 2-9 5-11 8z" fill="#43A047"/>'),
  elote:W('<path d="M36 10c8 0 12 12 12 26s-4 26-12 26-12-12-12-26 4-26 12-26z" fill="#FDD835"/><path d="M30 18h12M28 26h16M27 34h18M27 42h18M28 50h16M31 57h10" stroke="#F9A825" stroke-width="1.6"/><path d="M36 64c-10-2-18-14-18-30 6 8 10 20 18 30zM36 64c10-2 18-14 18-30-6 8-10 20-18 30z" fill="#7CB342"/>'),
  champinon:W('<path d="M14 36c0-12 10-20 22-20s22 8 22 20z" fill="#D7CCC8"/><path d="M28 36h16l-2 22h-12z" fill="#F5F0EB" stroke="#D7CCC8" stroke-width="1.5"/><circle cx="28" cy="27" r="2.5" fill="#fff" fill-opacity=".6"/><circle cx="42" cy="24" r="2" fill="#fff" fill-opacity=".6"/>'),
  nopal:W('<path d="M36 12c12 0 18 14 18 28s-8 22-18 22-18-8-18-22 6-28 18-28z" fill="#558B2F"/><path d="M36 14c8 2 12 14 12 26" stroke="#7CB342" stroke-width="2" fill="none"/><circle cx="30" cy="28" r="1.5" fill="#F1F8E9"/><circle cx="42" cy="32" r="1.5" fill="#F1F8E9"/><circle cx="32" cy="44" r="1.5" fill="#F1F8E9"/><circle cx="42" cy="48" r="1.5" fill="#F1F8E9"/><circle cx="28" cy="54" r="1.5" fill="#F1F8E9"/>'),
  pepino:W('<path d="M18 52c-4-4-2-10 4-16l16-16c6-6 12-8 16-4s2 10-4 16L34 48c-6 6-12 8-16 4z" fill="#558B2F"/><path d="M22 46l26-26" stroke="#8BC34A" stroke-width="2.5" stroke-linecap="round"/>'),
  betabel:W('<circle cx="36" cy="44" r="17" fill="#8E1B4E"/><ellipse cx="29" cy="38" rx="4" ry="3" fill="#fff" fill-opacity=".25"/><path d="M36 61v6" stroke="#8E1B4E" stroke-width="2.5" stroke-linecap="round"/><path d="M36 27c-4-8-10-12-14-12 2 6 8 10 14 12zM36 27c2-9 8-14 12-14-2 7-7 11-12 14z" fill="#43A047"/>'),
  saco:W('<path d="M22 22h28l6 38H16z" fill="#E8D3B0" stroke="#C9A877" stroke-width="2"/><path d="M22 22c4-4 24-4 28 0" stroke="#C9A877" stroke-width="3"/><path d="M28 18l2 6M44 18l-2 6" stroke="#8D6E4A" stroke-width="2.5" stroke-linecap="round"/><rect x="26" y="36" width="20" height="12" rx="2" fill="#fff" fill-opacity=".7"/>'),
  frasco:W('<rect x="22" y="22" width="28" height="38" rx="6" fill="#FFF3E0" stroke="#E0C9A6" stroke-width="2"/><rect x="20" y="14" width="32" height="10" rx="4" fill="#8E4FD1"/><rect x="26" y="34" width="20" height="14" rx="3" fill="#B07A4A"/>'),
  jengibre:W('<path d="M16 44c0-6 6-8 10-6 2-6 8-8 12-4 4-4 12-2 12 4 6 0 8 8 2 10-2 6-10 6-12 2-4 4-12 4-14-2-6 2-10-1-10-4z" fill="#D7B98E" stroke="#B8946A" stroke-width="1.5"/>'),
  jamaica:W('<path d="M36 18c4 6 4 12 0 18-4-6-4-12 0-18zM36 36c6-4 12-4 18 0-6 4-12 4-18 0zM36 36c-6-4-12-4-18 0 6 4 12 4 18 0zM36 36c4 6 4 12 0 18-4-6-4-12 0-18z" fill="#B0174A"/><circle cx="36" cy="36" r="4" fill="#7A0F33"/>')
};
const CATS = [
  {id:'verduras',name:'Verduras',ill:'jitomate',bg:'#FFE3E0'},
  {id:'frutas',name:'Frutas',ill:'mandarina',bg:'#FFEBD6'},
  {id:'aguacates',name:'Aguacates',ill:'aguacate',bg:'#E6F2D6'},
  {id:'hierbas',name:'Hierbas y brotes',ill:'cilantro',bg:'#E3F5E1'},
  {id:'chiles',name:'Chiles secos',ill:'guajillo',bg:'#FFE0E6'},
  {id:'semillas',name:'Semillas y granos',ill:'cacahuate',bg:'#F3E8DA'},
  {id:'especias',name:'Especias',ill:'frasco',bg:'#FFF0D0'},
  {id:'abarrotes',name:'Abarrotes',ill:'saco',bg:'#F6EDE1'},
  {id:'cremeria',name:'Cremería',ill:'queso',bg:'#FFF3D6'}
];
const UNITS = {kg:'por kg', pza:'por pieza', g250:'por 250 g', manojo:'por manojo', domo:'por domo'};
const P = (id,name,cat,unit,price,prev,ill,bg,tags=[],extra={}) => ({id,name,cat,unit,price,prev,ill,bg,tags,on:true,basic:false,season:false,...extra});
const SEED = [
  P("agu","Aguacate",'aguacates','kg',65,65,'aguacate','#E6F2D6',["MejorPrecio", "Local"],{"basic": true, "eq": "1 kg ≈ 3 a 4 piezas"}),
  P("p002","Arúgula",'hierbas','domo',35,35,'lechuga','#E3F5E1',[],{}),
  P("ajo","Ajo",'verduras','kg',90,90,'ajo','#FFE9E6',[],{"basic": true}),
  P("p004","Apio",'verduras','pza',25,25,'lechuga','#FFE9E6',[],{}),
  P("p005","Albahaca",'hierbas','manojo',15,15,'epazote','#E3F5E1',[],{}),
  P("p006","Betabel",'verduras','kg',22,22,'betabel','#FFE9E6',[],{}),
  P("p007","Blueberry",'frutas','domo',55,55,'moras','#FFEBD6',[],{}),
  P("p008","Brote de pensamiento",'hierbas','domo',45,45,'lechuga','#E3F5E1',[],{}),
  P("p009","Brote de amaranto",'hierbas','domo',45,45,'lechuga','#E3F5E1',[],{}),
  P("p010","Brote de betabel",'hierbas','domo',45,45,'lechuga','#E3F5E1',[],{}),
  P("p011","Champiñón",'verduras','kg',70,70,'champinon','#FFE9E6',[],{}),
  P("p012","Calabaza",'verduras','kg',22,22,'pepino','#FFE9E6',[],{}),
  P("p013","Camote",'verduras','kg',30,30,'papa','#FFE9E6',[],{}),
  P("ceb","Cebolla blanca",'verduras','kg',24,24,'cebolla','#FFE9E6',[],{"basic": true}),
  P("p015","Cebolla taquera",'verduras','kg',28,28,'cebolla','#FFE9E6',[],{}),
  P("p016","Cebolla morada",'verduras','kg',35,35,'cebolla','#FFE9E6',[],{}),
  P("p017","Chayote",'verduras','kg',18,18,'pepino','#FFE9E6',[],{}),
  P("cil","Cilantro",'hierbas','manojo',12,12,'cilantro','#E3F5E1',["Fresco"],{"basic": true}),
  P("p019","Ejote",'verduras','kg',40,40,'pepino','#FFE9E6',[],{}),
  P("p020","Elote",'verduras','kg',20,20,'elote','#FFE9E6',[],{}),
  P("p021","Grano de elote",'verduras','kg',45,45,'elote','#FFE9E6',[],{}),
  P("p022","Epazote",'hierbas','manojo',10,10,'epazote','#E3F5E1',[],{}),
  P("p023","Espinaca",'verduras','kg',30,30,'lechuga','#FFE9E6',[],{}),
  P("p024","Espinaca baby",'hierbas','domo',38,38,'lechuga','#E3F5E1',[],{}),
  P("p025","Frambuesa",'frutas','domo',55,55,'moras','#FFEBD6',[],{}),
  P("p026","Fresa",'frutas','domo',45,45,'moras','#FFEBD6',["Temporada"],{}),
  P("gua","Guayaba",'frutas','kg',35,35,'guayaba','#FFEBD6',["Temporada"],{"season": true}),
  P("p028","Chile habanero",'verduras','kg',80,80,'serrano','#FFE9E6',[],{}),
  P("jal","Chile jalapeño",'verduras','kg',35,35,'serrano','#FFE9E6',[],{"basic": true}),
  P("jit","Jitomate",'verduras','kg',26,26,'jitomate','#FFE9E6',["Fresco"],{"basic": true}),
  P("p031","Jícama",'verduras','kg',25,25,'papa','#FFE9E6',[],{}),
  P("p032","Lechuga italiana",'verduras','pza',18,18,'lechuga','#FFE9E6',[],{}),
  P("p033","Lechuga sangría",'verduras','pza',20,20,'lechuga','#FFE9E6',[],{}),
  P("p034","Lechuga orejona",'verduras','pza',18,18,'lechuga','#FFE9E6',[],{}),
  P("p035","Lechuga romana",'verduras','pza',20,20,'lechuga','#FFE9E6',[],{}),
  P("p036","Limón con semilla",'frutas','kg',28,28,'limon','#FFEBD6',[],{}),
  P("lim","Limón sin semilla",'frutas','kg',32,32,'limon','#FFEBD6',["MejorPrecio"],{"basic": true}),
  P("p038","Limón eureka",'frutas','kg',45,45,'limon','#FFEBD6',[],{}),
  P("p039","Hierbas de olor",'hierbas','manojo',10,10,'epazote','#E3F5E1',[],{}),
  P("p040","Manzana roja",'frutas','kg',45,45,'manzana','#FFEBD6',[],{}),
  P("p041","Manzana verde",'frutas','kg',50,50,'manzana','#FFEBD6',[],{}),
  P("p042","Manzana amarilla",'frutas','kg',45,45,'manzana','#FFEBD6',[],{}),
  P("p043","Manzana piñatera",'frutas','kg',30,30,'manzana','#FFEBD6',["Temporada"],{}),
  P("p044","Naranja",'frutas','kg',18,18,'mandarina','#FFEBD6',["Temporada"],{"season": true}),
  P("p045","Nopal entero",'verduras','kg',20,20,'nopal','#FFE9E6',[],{}),
  P("p046","Nopal rebanado",'verduras','kg',30,30,'nopal','#FFE9E6',[],{}),
  P("p047","Papa alfa",'verduras','kg',28,28,'papa','#FFE9E6',[],{}),
  P("p048","Chile poblano",'verduras','kg',40,40,'serrano','#FFE9E6',[],{}),
  P("p049","Papa cambray",'verduras','kg',35,35,'papa','#FFE9E6',[],{}),
  P("p050","Papaya",'frutas','kg',28,28,'sandia','#FFEBD6',[],{}),
  P("p051","Pepino",'verduras','kg',20,20,'pepino','#FFE9E6',[],{}),
  P("p052","Perejil",'hierbas','manojo',10,10,'cilantro','#E3F5E1',[],{}),
  P("p053","Pimiento rojo",'verduras','kg',60,60,'jitomate','#FFE9E6',[],{}),
  P("p054","Pimiento verde",'verduras','kg',45,45,'tomatillo','#FFE9E6',[],{}),
  P("p055","Piña",'frutas','pza',35,35,'pina','#FFEBD6',[],{}),
  P("p056","Plátano tabasco",'frutas','kg',22,22,'platano','#FFEBD6',[],{}),
  P("p057","Plátano macho",'frutas','kg',28,28,'platano','#FFEBD6',[],{}),
  P("p058","Sandía",'frutas','kg',18,18,'sandia','#FFEBD6',[],{}),
  P("tom","Tomate verde",'verduras','kg',30,30,'tomatillo','#FFE9E6',["Fresco"],{"basic": true}),
  P("p060","Tomate manzano",'verduras','kg',30,30,'jitomate','#FFE9E6',[],{}),
  P("p061","Toronja",'frutas','kg',22,22,'mandarina','#FFEBD6',["Temporada"],{"season": true}),
  P("p062","Zanahoria",'verduras','kg',18,18,'zanahoria','#FFE9E6',[],{}),
  P("p063","Zarzamora",'frutas','kg',90,90,'moras','#FFEBD6',[],{}),
  P("p064","Melón",'frutas','pza',40,40,'sandia','#FFEBD6',[],{}),
  P("p065","Rábano",'verduras','kg',25,25,'betabel','#FFE9E6',[],{}),
  P("p066","Uva verde",'frutas','kg',70,70,'uva','#FFEBD6',[],{}),
  P("p067","Col blanca",'verduras','pza',25,25,'lechuga','#FFE9E6',[],{}),
  P("p068","Col morada",'verduras','pza',30,30,'lechuga','#FFE9E6',[],{}),
  P("man","Mandarina",'frutas','kg',30,30,'mandarina','#FFEBD6',["Temporada"],{"season": true}),
  P("p070","Jitomate cherry",'verduras','domo',35,35,'jitomate','#FFE9E6',[],{}),
  P("p071","Poro",'verduras','pza',15,15,'cebolla','#FFE9E6',[],{}),
  P("p072","Hierbabuena",'hierbas','manojo',10,10,'epazote','#E3F5E1',[],{}),
  P("p073","Menta",'hierbas','manojo',12,12,'epazote','#E3F5E1',[],{}),
  P("p074","Germen de alfalfa",'hierbas','kg',60,60,'lechuga','#E3F5E1',[],{}),
  P("p075","Germen de soya",'hierbas','kg',40,40,'lechuga','#E3F5E1',[],{}),
  P("p076","Chile guajillo",'chiles','kg',160,160,'guajillo','#FFE0E6',[],{}),
  P("p077","Chile de árbol",'chiles','kg',180,180,'guajillo','#FFE0E6',[],{}),
  P("p078","Chile pasilla",'chiles','kg',220,220,'ancho','#FFE0E6',[],{}),
  P("p079","Chile ancho",'chiles','kg',220,220,'ancho','#FFE0E6',[],{}),
  P("p080","Chile morita",'chiles','kg',200,200,'ancho','#FFE0E6',[],{}),
  P("p081","Mole Teloloapan",'abarrotes','kg',220,220,'frasco','#F6EDE1',["Local"],{}),
  P("p082","Sal fina",'abarrotes','kg',20,20,'saco','#F6EDE1',[],{}),
  P("p083","Sal de grano",'abarrotes','kg',18,18,'saco','#F6EDE1',[],{}),
  P("p084","Consomé sazonador",'abarrotes','kg',120,120,'frasco','#F6EDE1',[],{}),
  P("p085","Azúcar blanca",'abarrotes','kg',32,32,'saco','#F6EDE1',[],{}),
  P("p086","Azúcar estándar",'abarrotes','kg',28,28,'saco','#F6EDE1',[],{}),
  P("p087","Frijol negro",'semillas','kg',40,40,'saco','#F3E8DA',[],{}),
  P("p088","Frijol coconita",'semillas','kg',48,48,'saco','#F3E8DA',[],{}),
  P("p089","Arroz",'semillas','kg',32,32,'saco','#F3E8DA',[],{}),
  P("p090","Jamaica",'abarrotes','kg',180,180,'jamaica','#F6EDE1',[],{}),
  P("p091","Piloncillo",'abarrotes','kg',45,45,'saco','#F6EDE1',[],{}),
  P("p092","Pimienta negra molida",'especias','kg',380,380,'frasco','#FFF0D0',[],{}),
  P("p093","Pimienta negra entera",'especias','kg',360,360,'frasco','#FFF0D0',[],{}),
  P("p094","Ajo italiano grande",'verduras','kg',120,120,'ajo','#FFE9E6',[],{}),
  P("p095","Orégano",'especias','kg',220,220,'oregano','#FFF0D0',[],{}),
  P("p096","Canela en polvo",'especias','kg',300,300,'frasco','#FFF0D0',[],{}),
  P("p097","Canela en vara",'especias','kg',350,350,'frasco','#FFF0D0',[],{}),
  P("p098","Nuez entera",'semillas','kg',280,280,'cacahuate','#F3E8DA',[],{}),
  P("p099","Cacahuate pelado",'semillas','kg',80,80,'cacahuate','#F3E8DA',[],{}),
  P("p100","Ajonjolí",'semillas','kg',120,120,'pepita','#F3E8DA',[],{}),
  P("p101","Harina",'abarrotes','kg',22,22,'saco','#F6EDE1',[],{}),
  P("p102","Fécula de maíz",'abarrotes','kg',60,60,'saco','#F6EDE1',[],{}),
  P("p103","Tuna",'frutas','kg',30,30,'nopal','#FFEBD6',[],{}),
  P("p104","Flor de calabaza",'verduras','kg',90,90,'mandarina','#FFE9E6',[],{}),
  P("p105","Huitlacoche",'verduras','kg',120,120,'champinon','#FFE9E6',[],{}),
  P("p106","Jengibre",'verduras','kg',90,90,'jengibre','#FFE9E6',[],{}),
  P('que','Queso fresco','cremeria','pza',95,95,'queso','#FFF3D6',[],{eq:'Pieza de aprox. 500 g'}),
  P('cre','Crema de rancho','cremeria','pza',60,60,'crema','#E3F2FD',['Local'],{eq:'Bote de 1 litro'}),
  P('hue','Huevo de rancho','cremeria','pza',75,75,'huevo','#FFF3E0',[],{eq:'1 pieza = tapa de 18'})
];
const ZONES = [
  {id:1,name:'Zona 1',fee:25,min:150,cols:[['62000','Centro'],['62290','Vista Hermosa'],['62170','Tlaltenango'],['62240','Lomas de Cortés']]},
  {id:2,name:'Zona 2',fee:35,min:200,cols:[['62330','Delicias'],['62450','Chapultepec'],['62440','Acapantzingo'],['62130','Buenavista']]},
  {id:3,name:'Zona 3',fee:45,min:300,cols:[['62490','Palmira'],['62120','Rancho Cortés'],['62550','Jiutepec (límite)']]}
];
const FREE_FROM = 400;
const STATUS = ['Recibido','Armando tu bolsa','En camino','Entregado'];
const DSTATUS = ['Por recibir','Armando','En camino','Entregado'];
const TURNOS = {manana:'Mañana · 9:00 a 13:00 h', tarde:'Tarde · 14:00 a 18:00 h'};
const PAYS = {mp:'Mercado Pago', tr:'Transferencia', pos:'Terminal al recibir'};
const DAY = 864e5;
const sod = t => { const d=new Date(t); d.setHours(0,0,0,0); return d.getTime(); };
const curTurno = () => new Date().getHours() < 14 ? 'manana' : 'tarde';
const pad = n => String(n).padStart(4,'0');
const fmtT = t => new Date(t).toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit'})+' h';

/* ---------- Datos de ejemplo ---------- */
function rng(seed){ return ()=>{ seed|=0; seed=seed+0x6D2B79F5|0; let t=Math.imul(seed^seed>>>15,1|seed); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
const NAMES = ['María González','Jorge Ramírez','Lupita Sánchez','Fonda Doña Tere','Carlos Mendoza','Ana Pérez','Restaurante La Huerta','Sofía López','Taquería El Güero','Beatriz Vega','Roberto Cruz','Cocina Económica Mary','Familia Ortiz','Daniela Ruiz'];
function randomLines(r){
  const pool = SEED.slice(); for (let i=pool.length-1;i>0;i--){ const j=Math.floor(r()*(i+1)); [pool[i],pool[j]]=[pool[j],pool[i]]; }
  pool.sort((a,b)=>(b.basic?1:0)-(a.basic?1:0) + (r()-.5)*1.4);
  const k = 3+Math.floor(r()*6);
  return pool.slice(0,k).map(p=>{ const q = p.unit==='kg' ? [1,1,1.5,2,2,3][Math.floor(r()*6)] : 1+Math.floor(r()*2); return [p.id,q,p.prev]; });
}
function makeOrder(r, t, extra){
  const lines = randomLines(r); const z = ZONES[Math.floor(r()*3)]; const col = z.cols[Math.floor(r()*z.cols.length)];
  const sub = lines.reduce((s,[,q,pr])=>s+q*pr,0);
  return {id:'', who:NAMES[Math.floor(r()*NAMES.length)], addr:`Col. ${col[1]}, Cuernavaca`, lines, items:lines.length,
    total: Math.round(sub + (sub>=FREE_FROM?0:z.fee)), pay:['mp','mp','tr','pos'][Math.floor(r()*4)], turno: new Date(t).getHours()<14?'manana':'tarde',
    status:3, driver: r()<.55?'luis':'ana', t, picked:{}, missing:{}, times:[], demo:true, ...extra};
}
function genData(){
  const r = rng(20261106); const orders=[]; let id=1; const t0 = sod(Date.now());
  for (let d=13; d>=1; d--){
    const day = t0 - d*DAY; const dow = new Date(day).getDay();
    const n = 5 + Math.floor(r()*6) + (dow===6||dow===0 ? 4 : 0) + (dow===1?-2:0);
    for (let i=0;i<n;i++){
      const t = day + (r()<.6 ? 9 : 14)*36e5 + r()*3.5*36e5;
      const o = makeOrder(r, t); o.id = pad(id++); o.dur = 30+Math.floor(r()*55); o.doneAt = t + o.dur*6e4;
      o.lines.forEach(([pid])=>o.picked[pid]=true); orders.push(o);
    }
  }
  // Hoy
  const nowT = Date.now(); const tt = curTurno();
  const base = tt==='manana' ? t0 + 9*36e5 : t0 + 14*36e5;
  const mk = (ago, status, driver, picks) => { const t = Math.min(nowT - 6e4, base + 0) - ago*6e4 + 0; const o = makeOrder(r, Math.max(t0+7*36e5, nowT - ago*6e4), {status, driver, turno:tt}); o.id = pad(id++);
    o.times[0] = fmtT(o.t);
    if (status>=1){ o.times[1] = fmtT(o.t+8*6e4); o.lines.slice(0, status>=2 ? 99 : picks).forEach(([pid])=>o.picked[pid]=true); }
    if (status>=2) o.times[2] = fmtT(o.t+25*6e4);
    if (status===3){ o.dur = 40+Math.floor(r()*30); o.doneAt = o.t + o.dur*6e4; o.times[3]=fmtT(o.doneAt); }
    return o; };
  orders.push(mk(190,3,'ana'), mk(170,3,'luis'), mk(150,3,'luis'), mk(95,2,'ana'), mk(60,1,'luis',3), mk(22,0,'ana'), mk(9,0,'luis'));
  const restaurant = orders[orders.length-3]; restaurant.who = 'Restaurante La Huerta';
  return {orders, seq:id-1};
}
const DEFAULT = () => { const g = genData(); return {
  products: JSON.parse(JSON.stringify(SEED)),
  draft: {}, bag: {}, zone: {cp:'62290', col:'Vista Hermosa', zone:1},
  turno:'manana', pay:'mp', role:'cliente', bagStyle:'huacal',
  drivers:[{id:'luis',name:'Luis',last:Date.now()-5e5},{id:'ana',name:'Ana',last:Date.now()-9e5}],
  orders:g.orders, seq:g.seq, user:null,
  form:{name:'',phone:'',street:'',col:'Vista Hermosa',cp:'62290',ref:'',save:true}
};};
const KEY = 'mercappdito-v3';
let S;
try { S = JSON.parse(localStorage.getItem(KEY)) || DEFAULT(); } catch(e){ S = DEFAULT(); }
let V = {view:'inicio', arg:null, q:'', tag:null, adminQ:'', adminCat:'todas', showAdd:false, prefill:'', adminTab:'resumen', orderFilter:'abiertos', driverTab:curTurno(), driverId:'luis', open:{}};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch(e){ return false; } };

const $ = s => document.querySelector(s);
const money = n => new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN'}).format(n);
const money0 = n => new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN',maximumFractionDigits:0}).format(n);
const prod = id => S.products.find(p=>p.id===id);
const step = p => p.unit==='kg' ? 0.5 : 1;
const nf = n => String(+n.toFixed(2)).replace('.',',');
const qtyLabel = (p,q) => p.unit==='kg' ? `${nf(q)} kg` : p.unit==='g250' ? (q*250>=1000? nf(q*250/1000)+' kg' : q*250+' g') : p.unit==='manojo' ? `${q} ${q===1?'manojo':'manojos'}` : p.unit==='domo' ? `${q} ${q===1?'domo':'domos'}` : `${q} ${q===1?'pza':'pzas'}`;
const bagItems = () => Object.entries(S.bag).map(([id,q])=>({p:prod(id),q})).filter(x=>x.p);
const subtotal = () => bagItems().reduce((s,{p,q})=>s+p.price*q,0);
const zoneOf = () => ZONES.find(z=>z.id===S.zone?.zone);
const fee = () => { const z = zoneOf(); if(!z) return 0; return subtotal()>=FREE_FROM ? 0 : z.fee; };
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pic = p => p.photo ? `<img src="${p.photo}" alt="${esc(p.name)}">` : ILL[p.ill];
const todays = () => S.orders.filter(o=>o.t>=sod(Date.now()));
const openCount = d => S.orders.filter(o=>o.driver===d.id && o.status<3).length;
function toast(msg){ const t=$('#toast'); t.textContent=msg; t.classList.add('on'); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove('on'),2100); }
function greeting(){ const h=new Date().getHours(); return h<12?'¡Buenos días!':h<19?'¡Buenas tardes!':'¡Buenas noches!'; }
const pickInfo = o => { const n=o.lines.length, ok=o.lines.filter(([id])=>o.picked?.[id]).length, miss=o.lines.filter(([id])=>o.missing?.[id]).length; return {n, ok, miss, done: ok+miss===n}; };

