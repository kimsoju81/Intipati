import type { PyramidResult } from '../utils/metafizik';

interface PyramidDiagramProps {
  pyramid: PyramidResult;
  onSelectNumber?: (num: number) => void;
}

export function PyramidDiagram({ pyramid, onSelectNumber }: PyramidDiagramProps) {
  const { A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, U, V, S, W, X, T, P, Q, R } = pyramid;

  const box = (
    x: number,
    y: number,
    w: number,
    h: number,
    val: number,
    label: string,
    opts?: {
      fill?: string;
      text?: string;
      stroke?: string;
      fontSize?: number;
      bold?: boolean;
      clickable?: boolean;
    },
  ) => {
    const fill = opts?.fill ?? '#ffffff';
    const text = opts?.text ?? '#0b172a';
    const stroke = opts?.stroke ?? '#cbd5e1';
    const fontSize = opts?.fontSize ?? 18;
    const bold = opts?.bold ?? true;
    const clickable = opts?.clickable && onSelectNumber;

    return (
      <g
        onClick={clickable ? () => onSelectNumber(val) : undefined}
        className={clickable ? 'cursor-pointer' : undefined}
      >
        <rect
          x={x}
          y={y}
          width={w}
          height={h}
          rx={6}
          fill={fill}
          stroke={stroke}
          strokeWidth={1.5}
        />
        <text
          x={x + w / 2}
          y={y + h / 2 + fontSize * 0.35}
          textAnchor="middle"
          fill={text}
          fontSize={fontSize}
          fontWeight={bold ? 700 : 600}
          className="tabular-nums"
        >
          {val}
        </text>
        {label && (
          <text
            x={x + w - 5}
            y={y + 11}
            textAnchor="end"
            fill={text === '#ffffff' ? '#94a3b8' : '#64748b'}
            fontSize={8}
            fontWeight={600}
          >
            {label}
          </text>
        )}
      </g>
    );
  };

  return (
    <div className="w-full">
      <svg
        viewBox="0 0 420 356"
        className="w-full h-auto select-none"
        role="img"
        aria-label={`Rajah Piramid Tarikh Lahir ${pyramid.formatted}, Nombor Asas ${O}, Puncak Kewangan ${R}`}
      >
        {/* Garis latar penghubung */}
        <path
          d="M 70 46 L 350 46 M 210 46 L 210 218"
          stroke="#e2e8f0"
          strokeWidth={1}
          strokeDasharray="4 4"
        />

        {/* Label Tarikh Lahir (DD / MM / YYYY) */}
        <text x={115} y={14} textAnchor="middle" fill="#64748b" fontSize={9.5} fontWeight={600}>
          HARI
        </text>
        <text x={180} y={14} textAnchor="middle" fill="#64748b" fontSize={9.5} fontWeight={600}>
          BULAN
        </text>
        <text x={278} y={14} textAnchor="middle" fill="#64748b" fontSize={9.5} fontWeight={600}>
          TAHUN
        </text>

        {/* Baris 0: Digit Asal A-H */}
        {box(86, 20, 28, 30, A, 'A', { fill: '#f1f5f9', fontSize: 14 })}
        {box(116, 20, 28, 30, B, 'B', { fill: '#f1f5f9', fontSize: 14 })}
        {box(152, 20, 28, 30, C, 'C', { fill: '#f1f5f9', fontSize: 14 })}
        {box(182, 20, 28, 30, D, 'D', { fill: '#f1f5f9', fontSize: 14 })}
        {box(218, 20, 28, 30, E, 'E', { fill: '#f1f5f9', fontSize: 14 })}
        {box(248, 20, 28, 30, F, 'F', { fill: '#f1f5f9', fontSize: 14 })}
        {box(278, 20, 28, 30, G, 'G', { fill: '#f1f5f9', fontSize: 14 })}
        {box(308, 20, 28, 30, H, 'H', { fill: '#f1f5f9', fontSize: 14 })}

        {/* Garis sambung Baris 0 ke Baris 1 */}
        <path
          d="M 115 50 L 115 62 M 181 50 L 181 62 M 247 50 L 247 62 M 307 50 L 307 62"
          stroke="#94a3b8"
          strokeWidth={1.2}
        />

        {/* Baris 1: I, J, K, L */}
        {box(88, 62, 54, 42, I, 'I', { fill: '#ffffff', stroke: '#94a3b8', clickable: true })}
        {box(154, 62, 54, 42, J, 'J', { fill: '#ffffff', stroke: '#94a3b8', clickable: true })}
        {box(220, 62, 54, 42, K, 'K', { fill: '#ffffff', stroke: '#94a3b8', clickable: true })}
        {box(280, 62, 54, 42, L, 'L', { fill: '#ffffff', stroke: '#94a3b8', clickable: true })}

        {/* Baris 2: M, N + Sayap Kiri/Kanan (U,V & W,X) */}
        <path
          d="M 115 104 L 148 118 M 181 104 L 148 118 M 247 104 L 277 118 M 307 104 L 277 118"
          stroke="#cbd5e1"
          strokeWidth={1.2}
        />
        {/* Garis ke Sayap */}
        <path
          d="M 88 83 L 64 140 M 334 83 L 356 140"
          stroke="#e2e8f0"
          strokeWidth={1}
          strokeDasharray="3 3"
        />

        {box(100, 118, 96, 44, M, 'M', { fill: '#f8fafc', stroke: '#64748b', fontSize: 20, clickable: true })}
        {box(224, 118, 96, 44, N, 'N', { fill: '#f8fafc', stroke: '#64748b', fontSize: 20, clickable: true })}

        {/* Sayap Kiri: S, U, V */}
        <text x={44} y={120} textAnchor="middle" fill="#64748b" fontSize={8.5} fontWeight={600}>
          SAYAP KIRI
        </text>
        {box(10, 128, 32, 34, U, 'U', { fill: '#fcf8ee', stroke: '#d9a441', fontSize: 15, clickable: true })}
        {box(46, 128, 32, 34, V, 'V', { fill: '#fcf8ee', stroke: '#d9a441', fontSize: 15, clickable: true })}
        {box(28, 168, 34, 34, S, 'S', { fill: '#f8eed4', stroke: '#c89b3c', fontSize: 16, clickable: true })}

        {/* Sayap Kanan: W, X, T */}
        <text x={376} y={120} textAnchor="middle" fill="#64748b" fontSize={8.5} fontWeight={600}>
          SAYAP KANAN
        </text>
        {box(342, 128, 32, 34, W, 'W', { fill: '#fcf8ee', stroke: '#d9a441', fontSize: 15, clickable: true })}
        {box(378, 128, 32, 34, X, 'X', { fill: '#fcf8ee', stroke: '#d9a441', fontSize: 15, clickable: true })}
        {box(359, 168, 34, 34, T, 'T', { fill: '#f8eed4', stroke: '#c89b3c', fontSize: 16, clickable: true })}

        {/* Baris 3: O (Nombor Asas / Akar) */}
        <path
          d="M 148 162 L 210 178 M 272 162 L 210 178"
          stroke="#c89b3c"
          strokeWidth={1.6}
        />
        {box(156, 178, 108, 52, O, 'ASAS', {
          fill: '#0b172a',
          text: '#e7c275',
          stroke: '#c89b3c',
          fontSize: 28,
          clickable: true,
        })}

        {/* Laluan Bawah: Q, P -> R (Puncak Kewangan) */}
        <path
          d="M 176 230 L 146 250 M 244 230 L 274 250 M 146 290 L 210 306 M 274 290 L 210 306"
          stroke="#94a3b8"
          strokeWidth={1.3}
        />
        {box(106, 248, 82, 42, Q, 'Q', { fill: '#ffffff', stroke: '#64748b', fontSize: 19, clickable: true })}
        {box(232, 248, 82, 42, P, 'P', { fill: '#ffffff', stroke: '#64748b', fontSize: 19, clickable: true })}

        {box(164, 304, 92, 44, R, 'R', {
          fill: '#c89b3c',
          text: '#07101e',
          stroke: '#a67a21',
          fontSize: 23,
          clickable: true,
        })}

        <text x={210} y={288} textAnchor="middle" fill="#64748b" fontSize={8.5} fontWeight={600}>
          POLA JUTAWAN
        </text>
      </svg>

      {/* Petunjuk Ringkas */}
      <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] text-slate-500">
        <span>
          <strong className="text-navy-900">O</strong> Asas / Akar
        </span>
        <span>·</span>
        <span>
          <strong className="text-gold-600">S / T</strong> Sayap ({S} / {T})
          {pyramid.isCermin ? ' — Cermin' : ''}
        </span>
        <span>·</span>
        <span>
          <strong className="text-gold-600">R</strong> Wang ({R})
        </span>
      </div>
    </div>
  );
}
