/**
 * Ilustração editorial que abre cada matéria da revista.
 * Desenhos planos em SVG (nítidos em qualquer tela, sem imagens externas), com
 * a paleta térmica do projeto. Cada motivo representa a ideia central do tema.
 */
import type { Motivo } from '../../data/revistaPedagogica';

const A = '#14213a'; // tinta
const B = '#e8452c'; // quente
const C = '#2b3fbf'; // frio
const D = '#ffb000'; // sol
const E = '#6c3fc9'; // violeta
const F = '#fbfaf7'; // papel

function pessoa(x: number, y: number, cor: string, s = 1) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="0" cy="-26" r="11" fill={cor} />
      <path d="M-17 14 Q-17 -12 0 -12 Q17 -12 17 14 Z" fill={cor} />
    </g>
  );
}

function desenho(m: Motivo) {
  switch (m) {
    case 'quadro':
      return (
        <>
          <rect x="70" y="40" width="260" height="150" rx="6" fill={A} />
          <path d="M100 90 h120 M100 115 h170 M100 140 h90" stroke={F} strokeWidth="6" strokeLinecap="round" opacity=".85" />
          <circle cx="285" cy="95" r="18" fill="none" stroke={D} strokeWidth="5" />
          <rect x="60" y="190" width="280" height="10" rx="3" fill={B} />
          {pessoa(330, 230, C, 0.9)}
        </>
      );
    case 'roda':
      return (
        <>
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const a = (i / 7) * Math.PI * 2;
            return <g key={i}>{pessoa(200 + Math.cos(a) * 95, 140 + Math.sin(a) * 62, [B, C, E, D][i % 4], 0.85)}</g>;
          })}
          <circle cx="200" cy="140" r="26" fill={F} stroke={A} strokeWidth="4" />
          <path d="M190 140 h20 M200 130 v20" stroke={A} strokeWidth="4" strokeLinecap="round" />
        </>
      );
    case 'escada':
      return (
        <>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={70 + i * 52} y={200 - i * 32} width="56" height={32 + i * 32} fill={[C, E, B, D, A][i]} />
          ))}
          {pessoa(330, 60, B, 0.8)}
        </>
      );
    case 'pares':
      return (
        <>
          {pessoa(140, 170, C)}
          {pessoa(195, 170, B)}
          {pessoa(250, 170, E)}
          {pessoa(305, 170, D)}
          <path d="M140 110 q27 -30 55 0 M250 110 q27 -30 55 0" fill="none" stroke={A} strokeWidth="4" strokeDasharray="2 8" strokeLinecap="round" />
          <rect x="150" y="40" width="40" height="28" rx="6" fill={F} stroke={A} strokeWidth="3" />
          <text x="170" y="61" fontSize="18" fontWeight="700" textAnchor="middle" fill={A}>A</text>
          <rect x="260" y="40" width="40" height="28" rx="6" fill={A} />
          <text x="280" y="61" fontSize="18" fontWeight="700" textAnchor="middle" fill={F}>B</text>
        </>
      );
    case 'equipes':
      return (
        <>
          <circle cx="135" cy="140" r="70" fill={C} opacity=".15" />
          <circle cx="275" cy="140" r="70" fill={B} opacity=".15" />
          {pessoa(110, 160, C, 0.8)}{pessoa(150, 150, C, 0.8)}{pessoa(135, 195, C, 0.8)}
          {pessoa(250, 160, B, 0.8)}{pessoa(290, 150, B, 0.8)}{pessoa(275, 195, B, 0.8)}
          <rect x="180" y="40" width="40" height="52" rx="4" fill={F} stroke={A} strokeWidth="3" />
          <path d="M188 55 h24 M188 66 h24 M188 77 h16" stroke={A} strokeWidth="3" />
        </>
      );
    case 'blocos':
      return (
        <>
          <rect x="100" y="150" width="80" height="60" fill={C} />
          <rect x="185" y="150" width="80" height="60" fill={E} />
          <rect x="140" y="90" width="80" height="60" fill={B} />
          <rect x="225" y="90" width="60" height="60" fill={D} />
          <rect x="180" y="40" width="70" height="50" fill={A} />
          <path d="M290 60 l30 -20 v40 z" fill={B} />
        </>
      );
    case 'labirinto':
      return (
        <>
          <path d="M90 60 h220 v160 h-220 z M130 60 v120 h140 v-80 h-100 v40 h60" fill="none" stroke={A} strokeWidth="8" strokeLinejoin="round" />
          <circle cx="190" cy="140" r="12" fill={B} />
          <path d="M60 140 h40" stroke={C} strokeWidth="6" strokeLinecap="round" />
          <circle cx="340" cy="80" r="22" fill={D} />
          <text x="340" y="88" fontSize="22" fontWeight="700" textAnchor="middle" fill={A}>?</text>
        </>
      );
    case 'casa':
      return (
        <>
          <path d="M70 140 l60 -50 l60 50 v70 h-120 z" fill={C} />
          <rect x="115" y="160" width="30" height="50" fill={F} />
          <path d="M215 150 h60" stroke={A} strokeWidth="6" strokeLinecap="round" />
          <path d="M265 135 l20 15 l-20 15" fill="none" stroke={A} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="295" y="100" width="70" height="110" fill={B} />
          <rect x="305" y="112" width="50" height="34" fill={F} />
          <circle cx="130" cy="60" r="14" fill={D} />
        </>
      );
    case 'estacoes':
      return (
        <>
          {[[120, 90, C], [280, 90, B], [280, 200, E], [120, 200, D]].map(([x, y, c], i) => (
            <circle key={i} cx={x as number} cy={y as number} r="38" fill={c as string} />
          ))}
          <path d="M165 90 h70 M280 135 v20 M235 200 h-70 M120 155 v-20" stroke={A} strokeWidth="5" strokeDasharray="3 9" strokeLinecap="round" />
          <path d="M228 82 l10 8 l-10 8 M272 148 l8 10 l8 -10 M172 192 l-10 8 l10 8 M112 142 l8 -10 l8 10" fill="none" stroke={A} strokeWidth="4" />
        </>
      );
    case 'pasta':
      return (
        <>
          <path d="M100 80 h70 l15 15 h115 v120 h-200 z" fill={D} />
          <rect x="125" y="60" width="150" height="110" fill={F} stroke={A} strokeWidth="3" transform="rotate(-4 200 115)" />
          <path d="M145 90 h90 M145 108 h110 M145 126 h70" stroke={A} strokeWidth="4" transform="rotate(-4 200 115)" />
          <path d="M100 110 h200 v105 h-200 z" fill={B} />
          <circle cx="300" cy="70" r="24" fill="none" stroke={C} strokeWidth="6" />
          <path d="M317 87 l20 20" stroke={C} strokeWidth="7" strokeLinecap="round" />
        </>
      );
    case 'debate':
      return (
        <>
          <path d="M60 60 h130 v70 h-90 l-25 25 v-25 h-15 z" fill={C} />
          <path d="M340 90 h-130 v70 h90 l25 25 v-25 h15 z" fill={B} />
          <path d="M85 85 h80 M85 105 h55" stroke={F} strokeWidth="6" strokeLinecap="round" />
          <path d="M235 115 h80 M260 135 h55" stroke={F} strokeWidth="6" strokeLinecap="round" />
          <rect x="185" y="200" width="30" height="20" fill={A} />
          <path d="M170 200 h60" stroke={A} strokeWidth="6" />
        </>
      );
    case 'frasco':
      return (
        <>
          <path d="M175 50 h50 v50 l55 100 q5 15 -12 15 h-136 q-17 0 -12 -15 l55 -100 z" fill={F} stroke={A} strokeWidth="5" strokeLinejoin="round" />
          <path d="M142 165 q58 -20 116 0 l15 30 q3 10 -10 10 h-126 q-13 0 -10 -10 z" fill={B} />
          <circle cx="190" cy="130" r="8" fill={C} /><circle cx="215" cy="110" r="5" fill={C} /><circle cx="205" cy="80" r="4" fill={C} />
          <path d="M300 70 l20 -20 M320 90 h25 M300 110 l20 20" stroke={D} strokeWidth="6" strokeLinecap="round" />
        </>
      );
    case 'lapis':
      return (
        <>
          <rect x="70" y="50" width="200" height="170" fill={F} stroke={A} strokeWidth="3" />
          <path d="M95 85 h150 M95 110 h150 M95 135 h150 M95 160 h100" stroke={C} strokeWidth="3" opacity=".6" />
          <path d="M95 85 q20 -10 40 0 t40 0 t40 0" fill="none" stroke={A} strokeWidth="4" />
          <g transform="rotate(-35 290 150)">
            <rect x="240" y="135" width="120" height="26" fill={D} />
            <rect x="350" y="135" width="16" height="26" fill={B} />
            <path d="M240 135 l-25 13 l25 13 z" fill="#e9c9a0" />
            <path d="M223 144 l-8 4 l8 4 z" fill={A} />
          </g>
        </>
      );
    case 'estrelas':
      return (
        <>
          {[[120, 120, 34, D], [210, 90, 46, B], [300, 130, 30, E]].map(([x, y, r, c], i) => (
            <path key={i} transform={`translate(${x} ${y})`} d={estrela(r as number)} fill={c as string} />
          ))}
          <rect x="90" y="190" width="220" height="16" rx="8" fill="#e2e5e9" />
          <rect x="90" y="190" width="150" height="16" rx="8" fill={C} />
        </>
      );
    case 'palco':
      return (
        <>
          <path d="M60 50 q70 30 0 150 z M340 50 q-70 30 0 150 z" fill={B} />
          <rect x="60" y="40" width="280" height="18" fill={B} />
          <rect x="165" y="150" width="70" height="60" fill={A} />
          {pessoa(200, 135, C, 1.1)}
          <ellipse cx="200" cy="215" rx="120" ry="10" fill={D} opacity=".5" />
        </>
      );
    case 'marcacao':
      return (
        <>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x="100" y={55 + i * 42} width="26" height="26" rx="4" fill={i === 1 ? C : F} stroke={A} strokeWidth="3" />
              {i === 1 && <path d={`M106 ${68 + i * 42} l6 6 l10 -12`} stroke={F} strokeWidth="4" fill="none" />}
              <rect x="140" y={63 + i * 42} width={[150, 120, 170, 100][i]} height="10" rx="5" fill={i === 1 ? A : '#c9ced6'} />
            </g>
          ))}
          <circle cx="320" cy="80" r="22" fill={D} />
        </>
      );
    case 'linhas':
      return (
        <>
          <rect x="90" y="40" width="220" height="185" fill={F} stroke={A} strokeWidth="3" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path key={i} d={`M110 ${75 + i * 24} q40 -6 80 0 t${i % 2 ? 60 : 90} 0`} fill="none" stroke={i < 1 ? B : A} strokeWidth="4" strokeLinecap="round" />
          ))}
          <path d="M110 205 h40" stroke={C} strokeWidth="5" />
        </>
      );
    case 'duas-folhas':
      return (
        <>
          <rect x="80" y="55" width="140" height="170" fill={F} stroke={A} strokeWidth="3" transform="rotate(-5 150 140)" />
          <rect x="180" y="45" width="140" height="170" fill={F} stroke={A} strokeWidth="3" transform="rotate(4 250 130)" />
          <text x="140" y="140" fontSize="54" fontWeight="700" fill={C} textAnchor="middle">1</text>
          <text x="255" y="135" fontSize="54" fontWeight="700" fill={B} textAnchor="middle">2</text>
        </>
      );
    case 'lupa':
      return (
        <>
          <circle cx="180" cy="120" r="66" fill={C} opacity=".15" stroke={A} strokeWidth="10" />
          <path d="M228 168 l70 70" stroke={A} strokeWidth="18" strokeLinecap="round" />
          <path d="M150 120 q15 -25 30 0 t30 0" fill="none" stroke={B} strokeWidth="6" strokeLinecap="round" />
          <circle cx="320" cy="70" r="16" fill={D} />
        </>
      );
    case 'ciclo':
      return (
        <>
          <path d="M200 50 a85 85 0 1 1 -80 56" fill="none" stroke={C} strokeWidth="16" strokeLinecap="round" />
          <path d="M100 95 l22 15 l8 -26" fill="none" stroke={C} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="200" cy="135" r="30" fill={D} />
          <path d="M188 135 l9 9 l16 -18" fill="none" stroke={A} strokeWidth="6" strokeLinecap="round" />
        </>
      );
    case 'soma':
      return (
        <>
          {[60, 100, 80, 140].map((h, i) => (
            <rect key={i} x={90 + i * 50} y={210 - h} width="36" height={h} fill={[C, E, B, D][i]} />
          ))}
          <path d="M80 212 h220" stroke={A} strokeWidth="4" />
          <text x="320" y="110" fontSize="64" fontWeight="700" fill={A}>Σ</text>
        </>
      );
    case 'conversa':
      return (
        <>
          {pessoa(120, 190, C, 1.2)}
          {pessoa(290, 190, B, 1.2)}
          <path d="M140 70 h90 v50 h-60 l-20 18 v-18 h-10 z" fill={C} />
          <path d="M270 100 h-90 v50 h60 l20 18 v-18 h10 z" fill={B} opacity=".9" />
          <text x="185" y="104" fontSize="28" fontWeight="700" fill={F} textAnchor="middle">?</text>
          <path d="M210 125 l8 8 l14 -16" stroke={F} strokeWidth="5" fill="none" />
        </>
      );
    case 'circulo-pessoas':
      return (
        <>
          <circle cx="200" cy="135" r="62" fill="none" stroke={D} strokeWidth="10" />
          {[0, 1, 2, 3, 4].map((i) => {
            const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
            return <g key={i}>{pessoa(200 + Math.cos(a) * 100, 150 + Math.sin(a) * 75, [C, B, E, A, C][i], 0.75)}</g>;
          })}
        </>
      );
    case 'portfolio':
      return (
        <>
          {[0, 1, 2].map((i) => (
            <rect key={i} x={110 + i * 22} y={60 + i * 18} width="150" height="120" fill={[F, '#eef0f3', F][i]} stroke={A} strokeWidth="3" />
          ))}
          <path d="M175 120 h90 M175 140 h70" stroke={C} strokeWidth="5" />
          <path d="M90 150 h220 v70 h-220 z" fill={E} />
          <rect x="185" y="140" width="30" height="16" rx="3" fill={D} />
        </>
      );
    case 'tabela':
      return (
        <>
          <rect x="80" y="50" width="240" height="170" fill={F} stroke={A} strokeWidth="4" />
          <path d="M80 92 h240 M80 134 h240 M80 176 h240 M160 50 v170 M240 50 v170" stroke={A} strokeWidth="3" />
          <rect x="82" y="52" width="76" height="38" fill={C} />
          <circle cx="200" cy="113" r="10" fill={B} /><circle cx="280" cy="155" r="10" fill={D} /><circle cx="200" cy="197" r="10" fill={E} />
        </>
      );
    case 'espelho':
      return (
        <>
          <ellipse cx="200" cy="125" rx="70" ry="90" fill="#dfe8f5" stroke={A} strokeWidth="8" />
          {pessoa(200, 160, C, 1.3)}
          <path d="M160 60 q20 -14 40 0" stroke={F} strokeWidth="6" fill="none" strokeLinecap="round" />
          <rect x="190" y="215" width="20" height="20" fill={A} />
        </>
      );
    case 'caderno':
      return (
        <>
          <rect x="100" y="45" width="200" height="180" rx="6" fill={B} />
          <rect x="118" y="55" width="172" height="160" fill={F} />
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M135 ${85 + i * 26} h${[130, 110, 140, 90, 120][i]}`} stroke={A} strokeWidth="4" strokeLinecap="round" />
          ))}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle key={i} cx="108" cy={65 + i * 28} r="5" fill={A} />
          ))}
        </>
      );
    case 'celular':
      return (
        <>
          <rect x="150" y="35" width="100" height="190" rx="14" fill={A} />
          <rect x="160" y="55" width="80" height="140" rx="4" fill={F} />
          <rect x="170" y="70" width="60" height="14" rx="4" fill={C} />
          <rect x="170" y="94" width="60" height="14" rx="4" fill={B} />
          <rect x="170" y="118" width="60" height="14" rx="4" fill={D} />
          <rect x="170" y="142" width="60" height="14" rx="4" fill={E} />
          <path transform="translate(300 80)" d={estrela(22)} fill={D} />
        </>
      );
    case 'quebra-cabeca':
      return (
        <>
          <path d="M100 70 h70 q0 -20 20 -20 t20 20 h70 v70 q-20 0 -20 20 t20 20 v40 h-180 z" fill={C} />
          <path d="M280 140 q-20 0 -20 20 t20 20 h40 v-40 z" fill={B} />
          <path d="M100 200 h90 v30 h-90 z" fill={D} />
          <circle cx="320" cy="70" r="20" fill={E} />
        </>
      );
  }
}

function estrela(r: number) {
  const p: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const rr = i % 2 ? r * 0.45 : r;
    p.push(`${Math.cos(a) * rr},${Math.sin(a) * rr}`);
  }
  return 'M' + p.join(' L') + ' Z';
}

export function Ilustracao({ motivo, rotulo }: { motivo: Motivo; rotulo: string }) {
  return (
    <svg className="ilustracao" viewBox="0 0 400 260" role="img" aria-label={rotulo} preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="260" fill="#f3efe6" />
      <circle cx="330" cy="40" r="120" fill={D} opacity=".18" />
      <circle cx="40" cy="250" r="110" fill={C} opacity=".1" />
      {desenho(motivo)}
    </svg>
  );
}
