import { memo } from 'react'

/**
 * L'immeuble en coupe (repère 1200 × 920). Dessin entièrement vectoriel, sans image.
 * Les pannes et l'eau s'allument par CSS selon data-panne (icône du type d'estimation) et data-vanne.
 */

/** Pièce associée à chaque icône de l'estimateur : [x, y, largeur, hauteur]. */
export const LIEUX: Record<string, [number, number, number, number]> = {
  Bath: [222, 120, 418, 210],
  Wrench: [652, 120, 326, 210],
  Droplets: [222, 346, 338, 278],
  Flame: [572, 346, 406, 278],
  Thermometer: [224, 660, 160, 190],
  Waves: [776, 660, 202, 190],
}

/** Un tuyau de cuivre : l'ombre, le métal, le reflet, et l'eau qui passe. */
function Cuivre({ d, l = 10, eau = true }: { d: string; l?: number; eau?: boolean }) {
  return (
    <g fill="none" strokeLinejoin="round" strokeLinecap="round">
      <path d={d} stroke="#7d3f1f" strokeWidth={l + 3} />
      <path d={d} stroke="#c47743" strokeWidth={l} />
      <path d={d} stroke="#f0bd93" strokeWidth={l * 0.26} transform={`translate(${-l * 0.16} ${-l * 0.16})`} />
      {eau && <path d={d} className="flux" stroke="#8fe0ff" strokeWidth={l * 0.34} strokeDasharray="7 19" />}
    </g>
  )
}
const Raccord = ({ x, y, v = false }: { x: number; y: number; v?: boolean }) => <rect x={x - (v ? 9 : 6)} y={y - (v ? 6 : 9)} width={v ? 18 : 12} height={v ? 12 : 18} rx="3" fill="#a45a2f" stroke="#7d3f1f" strokeWidth="1.5" />

function Fenetre({ x, y, w = 38, h = 92, fond = '#35525e' }: { x: number; y: number; w?: number; h?: number; fond?: string }) {
  const n = 5
  return (
    <g>
      <rect x={x - 6} y={y - 6} width={w + 12} height={h + 10} fill="#fff" opacity=".28" />
      <rect x={x} y={y} width={w} height={h} fill={fond} />
      <path d={`M${x + w / 2} ${y}v${h}M${x} ${y + h * 0.42}h${w}M${x} ${y + h * 0.72}h${w}`} stroke="#e9f0ef" strokeWidth="2" />
      {/* lambrequin lyonnais */}
      <path d={`M${x - 2} ${y - 2}h${w + 4}v11${Array.from({ length: n }, () => `q${-(w + 4) / n / 2} 9 ${-(w + 4) / n} 0`).join('')}z`} fill="#f7f4ea" />
      <rect x={x - 9} y={y + h + 2} width={w + 18} height="6" fill="#fff" opacity=".5" />
    </g>
  )
}

const goutte = (x: number, y: number, chute: number, retard = 0, r = 4.2) => (
  <path key={`${x}-${retard}`} className="goutte" style={{ ['--chute' as string]: `${chute}px`, animationDelay: `${retard}s` }} d={`M${x} ${y - r * 1.9}c${r * 0.6} ${r} ${r} ${r * 1.5} ${r} ${r * 2.1}a${r} ${r} 0 0 1 ${-2 * r} 0c0 ${-r * 0.6} ${r * 0.4} ${-r * 1.1} ${r} ${-r * 2.1}z`} fill="#2f9bc9" />
)

export const Immeuble = memo(function Immeuble({ nom }: { nom: string }) {
  const mots = nom.trim().split(/\s+/)
  const coupe = mots.length > 1 ? Math.ceil(mots.length / 2) : 1
  const lignes = [mots.slice(0, coupe).join(' '), mots.slice(coupe).join(' ')].filter(Boolean)
  return (
    <svg viewBox="0 0 1200 920" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="vieux" width="28" height="28" patternUnits="userSpaceOnUse"><rect width="28" height="28" fill="#dcc9a0" /><path d="M0 0h28M0 0v28" stroke="#c0a878" strokeWidth="1.6" /><circle cx="14" cy="14" r="4" fill="#c57f3c" /><path d="M14 6v16M6 14h16" stroke="#c57f3c" strokeWidth="1.6" /></pattern>
        <pattern id="neuf" width="64" height="32" patternUnits="userSpaceOnUse"><rect width="64" height="32" fill="#1f6474" /><path d="M0 0h64M0 16h64M0 0v16M32 16v16" stroke="#3f8796" strokeWidth="1.4" /></pattern>
        <pattern id="credence" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#fbfaf3" /><path d="M0 0h16M0 0v16" stroke="#cddad4" strokeWidth="1.2" /></pattern>
        <pattern id="pierre" width="84" height="48" patternUnits="userSpaceOnUse"><rect width="84" height="48" fill="#b7a184" /><g fill="#cbb798"><rect x="2" y="2" width="38" height="20" rx="5" /><rect x="44" y="2" width="38" height="20" rx="6" /><rect x="-18" y="26" width="36" height="20" rx="6" /><rect x="22" y="26" width="42" height="20" rx="5" /><rect x="68" y="26" width="34" height="20" rx="6" /></g></pattern>
        <pattern id="tuiles" width="22" height="13" patternUnits="userSpaceOnUse"><rect width="22" height="13" fill="#a84a31" /><path d="M0 13a11 9 0 0 1 22 0" fill="#c4634a" /></pattern>
        <pattern id="terre" width="120" height="90" patternUnits="userSpaceOnUse"><rect width="120" height="90" fill="#33261f" /><g fill="#46362c"><ellipse cx="22" cy="20" rx="9" ry="5" /><ellipse cx="82" cy="42" rx="13" ry="7" /><ellipse cx="40" cy="70" rx="7" ry="4" /><circle cx="108" cy="78" r="4" /><circle cx="60" cy="12" r="3" /></g></pattern>
        <linearGradient id="email" x1="0" x2="1"><stop offset="0" stopColor="#d9dedc" /><stop offset=".3" stopColor="#fff" /><stop offset="1" stopColor="#c3cbc9" /></linearGradient>
        <clipPath id="cave"><rect x="222" y="644" width="756" height="206" /></clipPath>
      </defs>

      {/* colline de Fourvière, sa basilique et sa tour */}
      <path d="M-1900 640V470C-1500 380-1050 350-760 286-520 232-330 176-120 168 60 160 230 250 420 330c200 84 700 40 1100 60 400 20 900 60 1300 40v210z" fill="#bdd9de" />
      <g fill="#a5c9d0" transform="translate(-10 50)"><rect x="18" y="44" width="78" height="66" /><path d="M14 44h86l-43-22z" />{[4, 26, 76, 98].map((x) => <path key={x} d={`M${x} 110V26h3v-8h4v8h2v-8h4v8h3v84z`} />)}<path d="M154 108l9-104 9 104h-5l-4-36-4 36z" /><path d="M150 108h26v5h-26z" /></g>

      {/* maisons voisines */}
      <g className="voisines">
        <rect x="-6" y="186" width="206" height="456" fill="#e6b364" /><path d="M-16 186h222l-14-30H-2z" fill="url(#tuiles)" />
        {[222, 366, 500].map((y) => [26, 112].map((x) => <Fenetre key={`${x}${y}`} x={x} y={y} />))}
        <rect x="1000" y="146" width="214" height="496" fill="#dd9880" /><path d="M994 146h230l-14-30H1006z" fill="url(#tuiles)" />
        {[184, 334].map((y) => [1036, 1128].map((x) => <Fenetre key={`${x}${y}`} x={x} y={y} h={100} />))}
        <path d="M1034 640V532a28 28 0 0 1 56 0v108z" fill="#3b5a4d" /><path d="M1062 506v134" stroke="#2b453a" strokeWidth="2" /><Fenetre x={1128} y={490} h={92} />
        <rect x="1214" y="214" width="260" height="428" fill="#efd49b" /><path d="M1206 214h280l-14-28h-250z" fill="url(#tuiles)" />
        {[252, 392, 520].map((y) => [1248, 1330, 1412].map((x) => <Fenetre key={`${x}${y}`} x={x} y={y} h={84} />))}
      </g>

      {/* sol */}
      <rect x="-1900" y="640" width="4800" height="900" fill="url(#terre)" /><rect x="-1900" y="634" width="4800" height="12" fill="#8a8f8c" />

      {/* camionnette */}
      <g className="camion"><path d="M-214 616v-84q0-10 10-10h112q8 0 13 7l27 38q26 4 26 20v29z" fill="#fff" /><path d="M-86 534h10l22 34h-32z" fill="#35525e" /><rect x="-214" y="598" width="188" height="18" fill="#d5321e" />{lignes.map((l, i) => <text key={i} x="-204" y={lignes.length === 1 ? 581 : 571 + i * 20} fontSize="18" fontWeight="700" fill="#12303b" {...(l.length > 11 ? { textLength: 108, lengthAdjust: 'spacingAndGlyphs' as const } : {})}>{l}</text>)}{[-176, -62].map((x) => <g key={x}><circle cx={x} cy="617" r="17" fill="#1b2226" /><circle cx={x} cy="617" r="7" fill="#c9d1d0" /></g>)}</g>

      {/* ---------- l'immeuble : toit et murs coupés */}
      <path d="M176 124 600 40l424 84z" fill="url(#tuiles)" /><path d="M262 120 600 62l338 58z" fill="#7b3425" /><path d="M330 120V108M470 120V84M600 120V62M730 120V84M870 120v-12" stroke="#a8674a" strokeWidth="7" />
      <g><rect x="222" y="34" width="34" height="80" fill="#c97a5a" /><rect x="216" y="30" width="46" height="8" fill="#8c3f2b" /><rect x="228" y="16" width="9" height="16" fill="#a84a31" /><rect x="242" y="16" width="9" height="16" fill="#a84a31" /><g className="fumee" fill="#fff"><circle cx="236" cy="6" r="7" /><circle cx="246" cy="-12" r="10" /><circle cx="262" cy="-34" r="13" /></g></g>

      {/* 2e étage, salle de bain : d'avant et d'après */}
      <g className="sdb-avant">
        <rect x="222" y="120" width="418" height="210" fill="url(#vieux)" /><rect x="222" y="322" width="418" height="8" fill="#8b6a45" />
        <path d="M286 152h176" stroke="#8c8f8d" strokeWidth="4" /><path d="M290 152c8 40 0 80 6 122h36c-6-40 4-80-2-122z" fill="#d9793a" /><path d="M301 152c6 40 0 80 5 122M316 152c5 40-1 80 4 122" stroke="#f0a765" strokeWidth="4" fill="none" />
        <path d="M280 262h186q8 0 7 8l-6 40q-2 14-16 14H296q-14 0-16-14l-7-40q-1-8 7-8z" fill="#9db087" /><rect x="270" y="257" width="206" height="11" rx="5" fill="#b7c8a1" />
        <path d="M548 254h70q-2 28-30 28h-10q-28 0-30-28z" fill="#9db087" /><rect x="542" y="248" width="82" height="9" rx="4" fill="#b7c8a1" /><path d="M573 282h20l5 42h-30z" fill="#8ba074" /><rect x="554" y="158" width="58" height="66" fill="#d6e6e6" stroke="#8b6a45" strokeWidth="6" /><path d="M582 248v-12h-10" stroke="#8c8f8d" strokeWidth="5" fill="none" />
      </g>
      <g className="sdb-apres">
        <rect x="222" y="120" width="418" height="210" fill="url(#neuf)" /><rect x="222" y="322" width="418" height="8" fill="#d8cdbb" />
        <rect x="270" y="136" width="150" height="186" fill="#fff" opacity=".16" /><path d="M420 134v188" stroke="#eaf6f7" strokeWidth="4" /><path d="M286 322V150h46" stroke="#f0d3a0" strokeWidth="5" fill="none" /><rect x="314" y="150" width="46" height="6" rx="3" fill="#f0d3a0" />
        <g className="pluie" stroke="#bdeaf8" strokeWidth="2.4" strokeDasharray="14 12">{[320, 329, 338, 347, 355].map((x) => <path key={x} d={`M${x} 160v158`} />)}</g>
        <rect x="376" y="196" width="34" height="44" fill="#164e5b" /><rect x="381" y="214" width="8" height="26" rx="2" fill="#e8b08f" /><rect x="393" y="208" width="9" height="32" rx="2" fill="#f7f4ea" />
        <rect x="462" y="250" width="152" height="34" rx="3" fill="#c48a56" /><path d="M538 250v34" stroke="#9c6839" strokeWidth="2" /><rect x="456" y="242" width="164" height="9" rx="2" fill="#f7f4ea" />{[500, 576].map((x) => <g key={x}><circle cx={x} cy="184" r="30" fill="#e6f3f4" stroke="#f0d3a0" strokeWidth="4" /><path d={`M${x - 24} 228h48q-3 15-18 15h-12q-15 0-18-15z`} fill="#fff" /></g>)}
        <path d="M436 172v112M452 172v112M436 184h16M436 206h16M436 228h16M436 250h16M436 272h16" stroke="#f0d3a0" strokeWidth="4" /><path d="M432 206h24v30h-24z" fill="#e8b08f" />
      </g>

      {/* 2e étage, toilettes et lavabo */}
      <g>
        <rect x="652" y="120" width="326" height="210" fill="#f4deab" /><rect x="652" y="244" width="326" height="86" fill="#e4bf73" /><path d="M652 244h326" stroke="#c99b48" strokeWidth="3" /><rect x="652" y="322" width="326" height="8" fill="#8b6a45" />
        <Fenetre x={776} y={146} w={46} h={92} fond="#bfe0e8" />
        <rect x="686" y="222" width="56" height="44" rx="5" fill="url(#email)" /><rect x="682" y="217" width="64" height="8" rx="3" fill="#fff" /><circle cx="714" cy="217" r="4" fill="#9aa5a3" /><path d="M692 268h66q14 0 13 10-3 24-28 26v18h-36v-20q-15-8-15-34z" fill="#fff" /><path d="M690 268h78" stroke="#c3cbc9" strokeWidth="5" strokeLinecap="round" />
        <path d="M884 206v-26a27 27 0 0 1 54 0v26z" fill="#d9ecef" stroke="#fff" strokeWidth="5" /><path d="M870 254h84q-3 30-32 30h-20q-29 0-32-30z" fill="#fff" /><rect x="862" y="248" width="100" height="9" rx="4" fill="url(#email)" /><path d="M902 284h20v38h-20z" fill="#e4e9e7" />
        <path d="M932 248v-20q0-9-9-9h-10v8" stroke="#7f8b8a" strokeWidth="6" fill="none" strokeLinecap="round" /><path d="M925 214h15" stroke="#d5321e" strokeWidth="6" strokeLinecap="round" />
      </g>

      {/* rez-de-chaussée, cuisine */}
      <g>
        <rect x="222" y="346" width="338" height="278" fill="#d3e2cf" /><rect x="222" y="450" width="338" height="60" fill="url(#credence)" /><rect x="222" y="616" width="338" height="8" fill="#9c6839" />
        <rect x="392" y="372" width="84" height="74" fill="#bfe0e8" stroke="#fff" strokeWidth="6" /><path d="M434 372v74M392 402h84" stroke="#fff" strokeWidth="4" /><path d="M396 446q6-22 14 0M412 446q8-28 16 0" stroke="#4f8a55" strokeWidth="5" fill="none" /><rect x="394" y="436" width="36" height="12" fill="#c4634a" />
        <path d="M268 346h54v50l16 32h-86l16-32z" fill="#f7f4ea" /><path d="M252 428h86" stroke="#c49a4a" strokeWidth="6" />
        <path d="M494 420h56" stroke="#9c6839" strokeWidth="6" /><path d="M500 417v-15h16v15zM522 417v-22h12v22zM538 417v-12h10v12z" fill="#dd9880" />
        <rect x="246" y="516" width="92" height="100" fill="#35525e" /><rect x="256" y="540" width="72" height="50" rx="3" fill="#1e343d" /><rect x="256" y="546" width="72" height="5" fill="#8c9b9e" />{[262, 280, 304, 322].map((x) => <circle key={x} cx={x} cy="528" r="4" fill="#d5321e" />)}
        <path d="M262 506h40q0-22-6-24h-28q-6 2-6 24z" fill="#c47743" /><path d="M302 490h22" stroke="#35525e" strokeWidth="5" strokeLinecap="round" />
        <rect x="342" y="516" width="44" height="100" fill="#5f8a78" /><rect x="388" y="516" width="100" height="100" fill="#274038" /><rect x="490" y="516" width="62" height="100" fill="#5f8a78" /><path d="M376 552v22M500 552v22" stroke="#f0d3a0" strokeWidth="4" strokeLinecap="round" /><path d="M388 516l-24 9v98l24-7z" fill="#719c8a" />
        <rect x="240" y="506" width="320" height="11" fill="#c48a56" /><path d="M404 506h70v15q0 8-8 8h-54q-8 0-8-8z" fill="#c3cbc9" /><path d="M452 506v-34q0-15-14-15t-14 15v5" stroke="#8c9b9e" strokeWidth="7" fill="none" strokeLinecap="round" />
        <path d="M438 529v22q0 15 13 15t13-15v-4h24" stroke="#f3f4ef" strokeWidth="11" fill="none" strokeLinejoin="round" /><path d="M438 529v22q0 15 13 15t13-15v-4h24" stroke="#c3cbc9" strokeWidth="2" fill="none" transform="translate(-4 2)" />
        <path d="M430 590h40l-5 27h-30z" fill="#d5321e" /><path d="M432 590q18-22 36 0" stroke="#8c9b9e" strokeWidth="2.5" fill="none" />
      </g>

      {/* rez-de-chaussée, atelier de canut */}
      <g>
        <rect x="572" y="346" width="406" height="278" fill="#f0c5ad" /><rect x="572" y="616" width="406" height="8" fill="#9c6839" />
        {[604, 684].map((x) => <g key={x}><rect x={x} y="374" width="62" height="180" fill="#d8eef3" stroke="#6b4a3a" strokeWidth="6" /><path d={`M${x + 31} 374v180M${x} 410h62M${x} 446h62M${x} 482h62M${x} 518h62`} stroke="#6b4a3a" strokeWidth="3.5" /></g>)}
        <rect x="790" y="466" width="188" height="10" fill="#8a5a3c" /><path d="M796 476v140" stroke="#8a5a3c" strokeWidth="8" /><path d="M790 430v36M824 430v36M790 432h70M858 430v36" stroke="#8a5a3c" strokeWidth="4" /><path d="M764 616l24-150M782 616l24-150M768 590h18M772 564h18M776 538h18M780 512h18M784 488h18" stroke="#a8704a" strokeWidth="4.5" />
        <rect x="868" y="444" width="106" height="22" rx="4" fill="#fff" /><path d="M886 440h88v20h-88z" fill="#1f6474" /><path d="M904 440v20M924 440v20M944 440v20" stroke="#8fc3cc" strokeWidth="4" /><rect x="866" y="434" width="22" height="16" rx="6" fill="#f7f4ea" />
        <path d="M640 616v-34q0-16 16-16h54q16 0 16 16v34z" fill="#1f6474" /><path d="M630 592q0-10 10-10t10 10v24h-20zM716 592q0-10 10-10t10 10v24h-20z" fill="#174f5c" /><path d="M650 592h66v14h-66z" fill="#2f8294" />
        <path d="M596 616v-90" stroke="#6b4a3a" strokeWidth="4" /><path d="M580 530l7-26h18l7 26z" fill="#f2c14e" />
        {/* radiateur en fonte, et son chat */}
        <g className="radiateur">{[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={846 + i * 16} y="536" width="13" height="70" rx="6" />)}<path d="M846 550h110M846 592h110" strokeWidth="5" /></g><path d="M852 606v10M950 606v10" stroke="#5b4a3f" strokeWidth="6" />
        <g className="chaleur" fill="none" stroke="#e8683f" strokeWidth="4" strokeLinecap="round"><path d="M936 522q-7-9 0-17t0-17" /><path d="M952 522q-7-9 0-17t0-17" /></g>
        <g className="chat-chaud" fill="#3b2f2b"><path d="M850 535q0-20 26-20 30 0 34 20z" /><circle cx="856" cy="521" r="11" /><path d="M847 516l1-12 8 6zM858 511l8-6 1 12z" /><path d="M908 532q14 2 14 16" stroke="#3b2f2b" strokeWidth="6" fill="none" strokeLinecap="round" /></g>
        <g className="chat-froid" fill="#3b2f2b"><path d="M668 566q-6-34 12-34 20 0 16 34z" /><circle cx="676" cy="524" r="12" /><path d="M665 520l0-14 10 7zM678 512l9-7 1 14z" /><circle cx="672" cy="523" r="2" fill="#f2c14e" /><circle cx="680" cy="523" r="2" fill="#f2c14e" /><path d="M696 562q18 0 14-16" stroke="#3b2f2b" strokeWidth="6" fill="none" strokeLinecap="round" /></g>
      </g>

      {/* cave voûtée */}
      <g>
        <rect x="222" y="644" width="756" height="206" fill="url(#pierre)" />
        {/* casier à bouteilles */}
        <rect x="690" y="744" width="84" height="104" fill="#6b4a3a" />{[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => <circle key={`${r}${c}`} cx={705 + c * 27} cy={758 + r * 25} r="9.5" fill={(r * 3 + c) % 5 === 2 ? '#8b6a45' : '#24483b'} stroke="#3b2a20" strokeWidth="2" />))}
        {/* chauffe-eau */}
        <path d="M274 836v14M330 836v14" stroke="#5b4a3f" strokeWidth="7" /><rect x="260" y="696" width="84" height="144" rx="22" fill="url(#email)" /><path d="M260 724h84M260 812h84" stroke="#b3bcba" strokeWidth="2" /><g className="jauge"><circle cx="302" cy="764" r="19" fill="#fff" stroke="#8c9b9e" strokeWidth="3" /><path className="aiguille" d="M302 764v-13" stroke="#d5321e" strokeWidth="4" strokeLinecap="round" /></g>
        {/* chaudière et son conduit */}
        <path d="M430 708V674H239V120" stroke="#8c9b9e" strokeWidth="15" fill="none" strokeLinejoin="round" /><path d="M426 708V670H235V120" stroke="#c9d3d2" strokeWidth="4" fill="none" />
        <rect x="390" y="706" width="82" height="136" rx="7" fill="#eef1ee" /><rect x="390" y="706" width="82" height="26" rx="7" fill="#d5321e" /><circle cx="406" cy="719" r="4" fill="#fff" /><circle cx="420" cy="719" r="4" fill="#fff" /><circle cx="431" cy="780" r="23" fill="#1e2a2e" stroke="#8c9b9e" strokeWidth="4" /><path className="flamme" d="M431 762q14 13 9 25-3 9-9 9t-9-9q-3-9 4-14 0 6 3 7 3-7 2-18z" fill="#ff9a2e" />
        {/* voûtes */}
        <path d="M222 640h756v56a126 40 0 0 0-252 0 126 40 0 0 0-252 0 126 40 0 0 0-252 0z" fill="#9c4a34" />
      </g>

      {/* murs coupés */}
      <g fill="#9c4a34"><path d="M200 120h22v730h-22zM978 120h22v730h-22zM200 330h800v16H200zM200 624h800v20H200zM200 850h800v22H200zM640 120h12v210h-12zM560 346h12v278h-12z" /></g>
      <g fill="#8a5a3c">{Array.from({ length: 19 }, (_, i) => <rect key={i} x={232 + i * 40} y="120" width="15" height="11" />)}{Array.from({ length: 19 }, (_, i) => <rect key={i} x={232 + i * 40} y="346" width="17" height="13" />)}</g>

      {/* évacuation en fonte */}
      <g fill="none" stroke="#56676c" strokeWidth="16" strokeLinejoin="round"><path d="M756 316H962V834H1600" /><path d="M962 834H866" /></g><g fill="#3f5055"><rect x="951" y="336" width="22" height="10" /><rect x="951" y="614" width="22" height="10" /><rect x="951" y="700" width="22" height="10" /></g><path d="M806 846h62" stroke="#22292b" strokeWidth="8" /><path d="M812 846h50" stroke="#8c9b9e" strokeWidth="3" strokeDasharray="5 5" />

      {/* réseau de cuivre */}
      <Cuivre d="M414 706V660H588V604H846" l={7} eau={false} />
      <Cuivre d="M566 1400V312" l={13} />
      <Cuivre d="M566 688H322V696" l={8} /><Cuivre d="M452 688V706" l={8} />
      <Cuivre d="M566 586H452V529" l={8} />
      <Cuivre d="M566 310H316V268" l={8} /><Cuivre d="M566 310H912V284" l={8} /><Cuivre d="M700 310V268" l={7} />
      {[[566, 688], [566, 586], [566, 310]].map(([x, y]) => <Raccord key={y} x={x} y={y} v />)}{[[452, 688], [700, 310], [640, 310]].map(([x, y]) => <Raccord key={`${x}${y}`} x={x} y={y} />)}
      <g><circle cx="566" cy="826" r="17" fill="#2c6f9e" stroke="#1b4a6c" strokeWidth="3" /><rect x="555" y="819" width="22" height="9" rx="2" fill="#f7f4ea" /><path className="compteur" d="M566 836l0-5" stroke="#fff" strokeWidth="2.5" /></g>
      <g className="volant"><circle cx="566" cy="762" r="37" fill="none" stroke="#7e1a0e" strokeWidth="15" /><circle cx="566" cy="762" r="37" fill="none" stroke="#d5321e" strokeWidth="11" /><path d="M566 725v74M534 743l64 38M598 743l-64 38" stroke="#d5321e" strokeWidth="8" /><circle cx="566" cy="762" r="11" fill="#f4d9b0" stroke="#7e1a0e" strokeWidth="3" /></g>

      {/* ---------- l'eau là où elle ne devrait pas être */}
      <g className="mal m-Droplets"><path className="flaque" d="M396 618q50-9 108 0 6 5-6 6H402q-14 0-6-6z" fill="#2f9bc9" />{goutte(451, 572, 20)}{goutte(451, 572, 20, 0.45)}{goutte(462, 646, 196, 0.1, 5)}{goutte(462, 646, 196, 0.7, 5)}{goutte(478, 646, 196, 0.4, 4)}</g>
      <g className="mal m-Wrench">{goutte(913, 232, 16)}{goutte(913, 232, 16, 0.5)}<path className="flaque" d="M872 325q44-7 88 0 4 5-6 5h-76q-10 0-6-5z" fill="#2f9bc9" /></g>
      <g className="mal m-Waves"><path className="jet" d="M814 846q-6-34 8-46 8 8 6 22 6-30 18-30 8 14 2 32 10-12 16-6 2 12-6 28z" fill="#5e8f86" /><path d="M770 850q8-13 62-13 66 0 76 13z" fill="#5e8f86" />{[[822, 806], [838, 792], [852, 810]].map(([x, y]) => <circle key={x} className="bulle" cx={x} cy={y} r="6" fill="#a9cfc6" />)}</g>
      <g className="mal m-Thermometer">{goutte(276, 846, 6)}{goutte(302, 842, 10, 0.4)}<path className="flaque" d="M236 847q60-9 130 0 5 4-6 4H242q-12 0-6-4z" fill="#2f9bc9" /></g>
      <g clipPath="url(#cave)"><g className="niveau"><path className="onde" d={`M100 0${'q21-9 42 0t42 0'.repeat(13)}V260H100z`} fill="#2f9bc9" opacity=".78" /><g className="canard" transform="translate(640 -2)"><path d="M-22 0q0-17 17-17 8 0 15 4l13-5q0 20-19 20h-15q-11 0-11-2z" fill="#f6c52f" /><circle cx="-9" cy="-23" r="10.5" fill="#f6c52f" /><path d="M-19-24l-9 3 9 4z" fill="#e8683f" /><circle cx="-12" cy="-26" r="1.9" fill="#12303b" /></g></g></g>

      {/* pièces laissées dans l'ombre quand on en choisit une */}
      <g className="ombres" fill="#12222a">{Object.entries(LIEUX).filter(([k]) => k !== 'Thermometer' && k !== 'Waves').map(([k, [x, y, w, h]]) => <rect key={k} className={`o-${k}`} x={x} y={y} width={w} height={h} />)}</g>
    </svg>
  )
})
