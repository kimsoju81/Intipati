import { useRef, useState } from 'react';
import { Download, Printer, ZoomIn, ZoomOut } from 'lucide-react';
import type { MatrixDestinyResult } from '../utils/matrixDestiny';

interface MatrixDestinySvgProps {
  matrix: MatrixDestinyResult;
  selectedZone: string;
  onSelectZone: (zoneKey: string) => void;
  onToast?: (msg: string) => void;
}

const CX = 440;
const CY = 440;
const RADIUS = 285;
const DIAG = Math.round(RADIUS * Math.SQRT1_2); // ~202

interface NodeDef {
  key: string;
  cx: number;
  cy: number;
  r: number;
  fill: string;
  stroke: string;
  strokeWidth?: number;
  textFill: string;
  fontSize: number;
  label: string;
  ageTag?: string;
  agePos?: { x: number; y: number; anchor?: 'start' | 'middle' | 'end' };
}

export function MatrixDestinySvg({
  matrix,
  selectedZone,
  onSelectZone,
  onToast,
}: MatrixDestinySvgProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [zoom, setZoom] = useState(1);

  const vertices = [
    { x: CX - RADIUS, y: CY }, // 0: A (0 thn)
    { x: CX - DIAG, y: CY - DIAG }, // 1: F (10 thn)
    { x: CX, y: CY - RADIUS }, // 2: B (20 thn)
    { x: CX + DIAG, y: CY - DIAG }, // 3: G (30 thn)
    { x: CX + RADIUS, y: CY }, // 4: C (40 thn)
    { x: CX + DIAG, y: CY + DIAG }, // 5: H (50 thn)
    { x: CX, y: CY + RADIUS }, // 6: D (60 thn)
    { x: CX - DIAG, y: CY + DIAG }, // 7: I (70 thn)
    { x: CX - RADIUS, y: CY }, // 8: A (80 thn)
  ];

  // Titik garisan rombus & segi empat dalaman
  const posM = { x: CX, y: CY + 190 };
  const posL = { x: CX + 190, y: CY };
  const posN = { x: (posM.x + posL.x) / 2, y: (posM.y + posL.y) / 2 }; // (535, 535)
  const posO = { x: (posM.x + posN.x) / 2, y: (posM.y + posN.y) / 2 }; // (487.5, 582.5)
  const posP = { x: (posL.x + posN.x) / 2, y: (posL.y + posN.y) / 2 }; // (582.5, 487.5)

  const diagPoint = (frac: number, sx: number, sy: number) => ({
    x: CX + sx * DIAG * frac,
    y: CY + sy * DIAG * frac,
  });

  const fMid = diagPoint(0.8, -1, -1);
  const fIn = diagPoint(0.62, -1, -1);
  const gMid = diagPoint(0.8, 1, -1);
  const gIn = diagPoint(0.62, 1, -1);
  const hMid = diagPoint(0.8, 1, 1);
  const hIn = diagPoint(0.62, 1, 1);
  const iMid = diagPoint(0.8, -1, 1);
  const iIn = diagPoint(0.62, -1, 1);

  const nodes: NodeDef[] = [
    // Pusat (Kuning Cerah)
    {
      key: 'E',
      cx: CX,
      cy: CY,
      r: 31,
      fill: '#fde047',
      stroke: '#ca8a04',
      strokeWidth: 2,
      textFill: '#0b172a',
      fontSize: 28,
      label: 'Watak / Zon Selesa',
    },
    // Bucu utama rombus (A & B Ungu, C & D Merah)
    {
      key: 'A',
      cx: CX - RADIUS,
      cy: CY,
      r: 31,
      fill: '#7e3af2',
      stroke: '#5b21b6',
      strokeWidth: 2,
      textFill: '#ffffff',
      fontSize: 27,
      label: 'Potret Diri (0 tahun)',
      ageTag: '0 thn',
      agePos: { x: CX - RADIUS - 48, y: CY + 4, anchor: 'end' },
    },
    {
      key: 'B',
      cx: CX,
      cy: CY - RADIUS,
      r: 31,
      fill: '#7e3af2',
      stroke: '#5b21b6',
      strokeWidth: 2,
      textFill: '#ffffff',
      fontSize: 27,
      label: 'Inti Pati Tinggi (20 tahun)',
      ageTag: '20 thn',
      agePos: { x: CX, y: CY - RADIUS - 44, anchor: 'middle' },
    },
    {
      key: 'C',
      cx: CX + RADIUS,
      cy: CY,
      r: 31,
      fill: '#dc2626',
      stroke: '#991b1b',
      strokeWidth: 2,
      textFill: '#ffffff',
      fontSize: 27,
      label: 'Karma Material (40 tahun)',
      ageTag: '40 thn',
      agePos: { x: CX + RADIUS + 48, y: CY + 4, anchor: 'start' },
    },
    {
      key: 'D',
      cx: CX,
      cy: CY + RADIUS,
      r: 31,
      fill: '#dc2626',
      stroke: '#991b1b',
      strokeWidth: 2,
      textFill: '#ffffff',
      fontSize: 27,
      label: 'Ekor Karma (60 tahun)',
      ageTag: '60 thn',
      agePos: { x: CX, y: CY + RADIUS + 50, anchor: 'middle' },
    },
    // Bucu segi empat generasi (Putih bergaris hitam)
    {
      key: 'F',
      cx: CX - DIAG,
      cy: CY - DIAG,
      r: 26,
      fill: '#ffffff',
      stroke: '#0f172a',
      strokeWidth: 2.5,
      textFill: '#0f172a',
      fontSize: 24,
      label: 'Generasi Lelaki Atas (10 tahun)',
      ageTag: '10 thn',
      agePos: { x: CX - DIAG - 30, y: CY - DIAG - 26, anchor: 'end' },
    },
    {
      key: 'G',
      cx: CX + DIAG,
      cy: CY - DIAG,
      r: 26,
      fill: '#ffffff',
      stroke: '#0f172a',
      strokeWidth: 2.5,
      textFill: '#0f172a',
      fontSize: 24,
      label: 'Generasi Perempuan Atas (30 tahun)',
      ageTag: '30 thn',
      agePos: { x: CX + DIAG + 30, y: CY - DIAG - 26, anchor: 'start' },
    },
    {
      key: 'H',
      cx: CX + DIAG,
      cy: CY + DIAG,
      r: 26,
      fill: '#ffffff',
      stroke: '#0f172a',
      strokeWidth: 2.5,
      textFill: '#0f172a',
      fontSize: 24,
      label: 'Generasi Lelaki Bawah (50 tahun)',
      ageTag: '50 thn',
      agePos: { x: CX + DIAG + 30, y: CY + DIAG + 34, anchor: 'start' },
    },
    {
      key: 'I',
      cx: CX - DIAG,
      cy: CY + DIAG,
      r: 26,
      fill: '#ffffff',
      stroke: '#0f172a',
      strokeWidth: 2.5,
      textFill: '#0f172a',
      fontSize: 24,
      label: 'Generasi Perempuan Bawah (70 tahun)',
      ageTag: '70 thn',
      agePos: { x: CX - DIAG - 30, y: CY + DIAG + 34, anchor: 'end' },
    },
    // Paksi biru tua (Q, R) & putih (S, T)
    { key: 'Q', cx: CX - 232, cy: CY, r: 22, fill: '#2563eb', stroke: '#1d4ed8', textFill: '#ffffff', fontSize: 18, label: 'Hubungan Dengan Anak' },
    { key: 'R', cx: CX, cy: CY - 232, r: 22, fill: '#2563eb', stroke: '#1d4ed8', textFill: '#ffffff', fontSize: 18, label: 'Bakat Insani' },
    { key: 'S', cx: CX + 232, cy: CY, r: 21, fill: '#ffffff', stroke: '#0f172a', strokeWidth: 2, textFill: '#0f172a', fontSize: 18, label: 'Pengaktifan Aliran Wang' },
    { key: 'T', cx: CX, cy: CY + 232, r: 21, fill: '#ffffff', stroke: '#0f172a', strokeWidth: 2, textFill: '#0f172a', fontSize: 18, label: 'Ujian Fizikal Ekor Karma' },
    // Paksi biru muda (J, K) & oren (L, M)
    { key: 'J', cx: CX - 190, cy: CY, r: 20, fill: '#22d3ee', stroke: '#0891b2', textFill: '#ffffff', fontSize: 16, label: 'Hubungan Dengan Ibu Bapa' },
    { key: 'K', cx: CX, cy: CY - 190, r: 20, fill: '#22d3ee', stroke: '#0891b2', textFill: '#ffffff', fontSize: 16, label: 'Bakat Rohani' },
    { key: 'L', cx: posL.x, cy: posL.y, r: 20, fill: '#f59e0b', stroke: '#d97706', textFill: '#ffffff', fontSize: 16, label: 'Pintu Masuk Kewangan' },
    { key: 'M', cx: posM.x, cy: posM.y, r: 20, fill: '#f59e0b', stroke: '#d97706', textFill: '#ffffff', fontSize: 16, label: 'Pengajaran Hubungan' },
    // Nod hijau dalaman (J_inner, K_inner)
    { key: 'J_inner', cx: CX - 108, cy: CY, r: 17, fill: '#a3e635', stroke: '#65a30d', textFill: '#0b172a', fontSize: 14, label: 'Titik Sokongan Peribadi' },
    { key: 'K_inner', cx: CX, cy: CY - 108, r: 17, fill: '#a3e635', stroke: '#65a30d', textFill: '#0b172a', fontSize: 14, label: 'Titik Sokongan Ilham' },
    // Nod putih sebelah kanan pusat (seperti rajah rujukan)
    { key: 'E_anc', cx: CX + 54, cy: CY, r: 17, fill: '#ffffff', stroke: '#0f172a', strokeWidth: 2, textFill: '#0f172a', fontSize: 14, label: 'Kuasa Keluarga (Generasi)' },
    { key: 'E_heart', cx: CX + 92, cy: CY, r: 17, fill: '#ffffff', stroke: '#0f172a', strokeWidth: 2, textFill: '#0f172a', fontSize: 14, label: 'Titik Hati & Keseimbangan' },
    // Nod dalaman pepenjuru generasi
    { key: 'F_mid', cx: fMid.x, cy: fMid.y, r: 19, fill: '#ffffff', stroke: '#0f172a', strokeWidth: 2, textFill: '#0f172a', fontSize: 14, label: 'Garisan Generasi Lelaki' },
    { key: 'F_in', cx: fIn.x, cy: fIn.y, r: 16, fill: '#ffffff', stroke: '#0f172a', strokeWidth: 2, textFill: '#0f172a', fontSize: 13, label: 'Garisan Generasi Lelaki' },
    { key: 'G_mid', cx: gMid.x, cy: gMid.y, r: 19, fill: '#ffffff', stroke: '#0f172a', strokeWidth: 2, textFill: '#0f172a', fontSize: 14, label: 'Garisan Generasi Perempuan' },
    { key: 'G_in', cx: gIn.x, cy: gIn.y, r: 16, fill: '#ffffff', stroke: '#0f172a', strokeWidth: 2, textFill: '#0f172a', fontSize: 13, label: 'Garisan Generasi Perempuan' },
    { key: 'H_mid', cx: hMid.x, cy: hMid.y, r: 19, fill: '#ffffff', stroke: '#0f172a', strokeWidth: 2, textFill: '#0f172a', fontSize: 14, label: 'Garisan Generasi Lelaki' },
    { key: 'H_in', cx: hIn.x, cy: hIn.y, r: 16, fill: '#ffffff', stroke: '#0f172a', strokeWidth: 2, textFill: '#0f172a', fontSize: 13, label: 'Garisan Generasi Lelaki' },
    { key: 'I_mid', cx: iMid.x, cy: iMid.y, r: 19, fill: '#ffffff', stroke: '#0f172a', strokeWidth: 2, textFill: '#0f172a', fontSize: 14, label: 'Garisan Generasi Perempuan' },
    { key: 'I_in', cx: iIn.x, cy: iIn.y, r: 16, fill: '#ffffff', stroke: '#0f172a', strokeWidth: 2, textFill: '#0f172a', fontSize: 13, label: 'Garisan Generasi Perempuan' },
    // Garisan Kemakmuran (N, O ❤️, P $)
    { key: 'N', cx: posN.x, cy: posN.y, r: 19, fill: '#ffffff', stroke: '#0f172a', strokeWidth: 2, textFill: '#0f172a', fontSize: 14, label: 'Zon Kompromi' },
    { key: 'O', cx: posO.x, cy: posO.y, r: 19, fill: '#ffffff', stroke: '#dc2626', strokeWidth: 2.2, textFill: '#0f172a', fontSize: 14, label: 'Zon Hubungan & Cinta' },
    { key: 'P', cx: posP.x, cy: posP.y, r: 19, fill: '#ffffff', stroke: '#16a34a', strokeWidth: 2.2, textFill: '#0f172a', fontSize: 14, label: 'Zon Kewangan & Kerjaya' },
  ];

  // Kira kedudukan luar bagi setiap tanda umur perimeter
  const renderPerimeterTicks = () =>
    matrix.perimeterTicks.map((tick) => {
      const p1 = vertices[tick.segmentIndex];
      const p2 = vertices[tick.segmentIndex + 1];
      const x = p1.x + (p2.x - p1.x) * tick.fraction;
      const y = p1.y + (p2.y - p1.y) * tick.fraction;

      // Vektor normal ke luar dari pusat
      const vx = x - CX;
      const vy = y - CY;
      const len = Math.hypot(vx, vy) || 1;
      const nx = vx / len;
      const ny = vy / len;

      const ageDist = tick.isMid5 ? 20 : 14;
      const valDist = tick.isMid5 ? 39 : 31;
      const ax = x + nx * ageDist;
      const ay = y + ny * ageDist;
      const tx = x + nx * valDist;
      const ty = y + ny * valDist;

      const anchor: 'start' | 'middle' | 'end' =
        nx > 0.25 ? 'start' : nx < -0.25 ? 'end' : 'middle';

      return (
        <g key={`tick-${tick.age}`}>
          <circle
            cx={x}
            cy={y}
            r={tick.isMid5 ? 3.5 : 2.2}
            fill={tick.isMid5 ? '#0f172a' : '#475569'}
          />
          <text
            x={ax}
            y={ay + 2.5}
            textAnchor={anchor}
            fontSize={tick.isMid5 ? 9.5 : 6.8}
            fontWeight={tick.isMid5 ? 700 : 500}
            fill={tick.isMid5 ? '#0f172a' : '#475569'}
            className="tabular-nums"
          >
            {tick.isMid5 ? `${tick.label} thn` : tick.label}
          </text>
          <text
            x={tx}
            y={ty + 3}
            textAnchor={anchor}
            fontSize={tick.isMid5 ? 11 : 8.5}
            fontWeight={700}
            fill="#0b172a"
            className="tabular-nums"
          >
            {tick.value}
          </text>
        </g>
      );
    });

  const handleDownloadSvg = () => {
    const el = svgRef.current;
    if (!el) return;
    const serializer = new XMLSerializer();
    let source = serializer.serializeToString(el);
    if (!source.includes('xmlns=')) {
      source = source.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
    }
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `matrix-destiny-${matrix.formatted.replace(/\//g, '-')}.svg`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    onToast?.('Rajah SVG berjaya dimuat turun.');
  };

  const handleDownloadPng = () => {
    const el = svgRef.current;
    if (!el) return;
    const serializer = new XMLSerializer();
    let source = serializer.serializeToString(el);
    if (!source.includes('xmlns=')) {
      source = source.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
    }
    const svgBlob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1400;
      canvas.height = 1400;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const pngUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = pngUrl;
        link.download = `matrix-destiny-${matrix.formatted.replace(/\//g, '-')}.png`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        onToast?.('Rajah PNG berjaya dimuat turun.');
      }
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  const resolveZoneKey = (key: string) => {
    if (key.startsWith('F_') || key.startsWith('H_')) return 'F_H';
    if (key.startsWith('G_') || key.startsWith('I_')) return 'G_I';
    if (key === 'J_inner') return 'J';
    if (key === 'K_inner') return 'K';
    if (key === 'E_anc' || key === 'E_heart') return 'E';
    return key;
  };

  return (
    <div className="space-y-3">
      {/* Bar Kawalan Zum & Muat Turun */}
      <div className="no-print flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1 border border-slate-200">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))}
            aria-label="Kecilkan rajah"
            className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-md text-slate-700 hover:bg-white transition-colors"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="px-2 text-xs font-semibold text-navy-900 tabular-nums whitespace-nowrap">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.75, Number((z + 0.15).toFixed(2))))}
            aria-label="Besarkan rajah"
            className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-md text-slate-700 hover:bg-white transition-colors"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleDownloadSvg}
            className="min-h-[38px] px-2.5 rounded-lg border border-slate-200 bg-white text-navy-900 text-xs font-semibold flex items-center gap-1 hover:bg-slate-50 whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            SVG
          </button>
          <button
            type="button"
            onClick={handleDownloadPng}
            className="min-h-[38px] px-2.5 rounded-lg border border-slate-200 bg-white text-navy-900 text-xs font-semibold flex items-center gap-1 hover:bg-slate-50 whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            PNG
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[38px] px-2.5 rounded-lg bg-navy-900 text-white text-xs font-semibold flex items-center gap-1 hover:bg-navy-800 whitespace-nowrap"
          >
            <Printer className="w-3.5 h-3.5" />
            Cetak
          </button>
        </div>
      </div>

      {/* Kanvas SVG Interaktif */}
      <div className="w-full overflow-x-auto rounded-xl border border-slate-200 bg-white p-2">
        <div
          style={{ width: `${Math.round(zoom * 100)}%`, minWidth: zoom > 1 ? '440px' : '100%' }}
          className="mx-auto transition-[width] duration-150"
        >
          <svg
            ref={svgRef}
            viewBox="0 0 880 880"
            className="w-full h-auto block select-none"
            role="img"
            aria-label={`Rajah Oktagram Matrix Destiny bagi tarikh lahir ${matrix.formatted}`}
          >
            <defs>
              <marker
                id="arrow-male"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed" />
              </marker>
              <marker
                id="arrow-female"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626" />
              </marker>
            </defs>

            {/* Latar putih bersih */}
            <rect x={0} y={0} width={880} height={880} fill="#ffffff" />

            {/* Perimeter Oktagram */}
            <polygon
              points={vertices
                .slice(0, 8)
                .map((p) => `${p.x},${p.y}`)
                .join(' ')}
              fill="none"
              stroke="#0f172a"
              strokeWidth={1.8}
            />

            {/* Segi Empat Generasi (Ancestral Square) */}
            <rect
              x={CX - DIAG}
              y={CY - DIAG}
              width={DIAG * 2}
              height={DIAG * 2}
              fill="none"
              stroke="#0f172a"
              strokeWidth={1.7}
            />

            {/* Rombus Utama (Personal Diamond) */}
            <polygon
              points={`${CX},${CY - RADIUS} ${CX + RADIUS},${CY} ${CX},${CY + RADIUS} ${CX - RADIUS},${CY}`}
              fill="none"
              stroke="#0f172a"
              strokeWidth={1.8}
            />

            {/* Paksi Bumi (mendatar) & Langit (menegak) */}
            <line
              x1={CX - RADIUS}
              y1={CY}
              x2={CX + RADIUS}
              y2={CY}
              stroke="#64748b"
              strokeWidth={1.3}
            />
            <line
              x1={CX}
              y1={CY - RADIUS}
              x2={CX}
              y2={CY + RADIUS}
              stroke="#64748b"
              strokeWidth={1.3}
            />

            {/* Garisan Generasi Lelaki (F ke H) — Ungu */}
            <line
              x1={CX - DIAG + 20}
              y1={CY - DIAG + 20}
              x2={fIn.x - 12}
              y2={fIn.y - 12}
              stroke="#7c3aed"
              strokeWidth={1.8}
            />
            <line
              x1={CX}
              y1={CY}
              x2={fIn.x + 14}
              y2={fIn.y + 14}
              stroke="#7c3aed"
              strokeWidth={1.8}
              markerEnd="url(#arrow-male)"
            />
            <line
              x1={CX}
              y1={CY}
              x2={hIn.x - 14}
              y2={hIn.y - 14}
              stroke="#7c3aed"
              strokeWidth={1.8}
              markerEnd="url(#arrow-male)"
            />

            {/* Garisan Generasi Perempuan (G ke I) — Merah */}
            <line
              x1={CX + DIAG - 20}
              y1={CY - DIAG + 20}
              x2={gIn.x + 12}
              y2={gIn.y - 12}
              stroke="#dc2626"
              strokeWidth={1.8}
            />
            <line
              x1={CX}
              y1={CY}
              x2={gIn.x - 14}
              y2={gIn.y + 14}
              stroke="#dc2626"
              strokeWidth={1.8}
              markerEnd="url(#arrow-female)"
            />
            <line
              x1={CX}
              y1={CY}
              x2={iIn.x + 14}
              y2={iIn.y - 14}
              stroke="#dc2626"
              strokeWidth={1.8}
              markerEnd="url(#arrow-female)"
            />

            {/* Label Garisan Generasi (Bahasa Melayu) */}
            <g
              className="cursor-pointer"
              onClick={() => onSelectZone('F_H')}
            >
              <text
                x={CX - 86}
                y={CY - 96}
                transform={`rotate(45 ${CX - 86} ${CY - 96})`}
                textAnchor="middle"
                fontSize={10.5}
                fontWeight={600}
                fill="#4c1d95"
              >
                Garisan Generasi Lelaki
              </text>
            </g>
            <g
              className="cursor-pointer"
              onClick={() => onSelectZone('G_I')}
            >
              <text
                x={CX + 86}
                y={CY - 96}
                transform={`rotate(-45 ${CX + 86} ${CY - 96})`}
                textAnchor="middle"
                fontSize={10.5}
                fontWeight={600}
                fill="#991b1b"
              >
                Garisan Generasi Perempuan
              </text>
            </g>

            {/* Garisan Kemakmuran (Putus-putus antara M dan L) */}
            <line
              x1={posM.x}
              y1={posM.y}
              x2={posL.x}
              y2={posL.y}
              stroke="#334155"
              strokeWidth={1.4}
              strokeDasharray="6 5"
            />

            {/* Simbol Hati Merah (❤️ Hubungan) berhampiran O */}
            <g
              transform={`translate(${posO.x - 16}, ${posO.y - 54})`}
              className="cursor-pointer"
              onClick={() => onSelectZone('O')}
            >
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                fill="#dc2626"
                transform="scale(0.9)"
              />
            </g>

            {/* Simbol Dolar Hijau ($ Kewangan) berhampiran P */}
            <text
              x={posP.x - 36}
              y={posP.y - 16}
              fontSize={24}
              fontWeight={800}
              fill="#16a34a"
              textAnchor="middle"
              className="cursor-pointer"
              onClick={() => onSelectZone('P')}
            >
              $
            </text>

            {/* Penanda Umur Perimeter 0–80 tahun */}
            {renderPerimeterTicks()}

            {/* Semua Nod Interaktif */}
            {nodes.map((node) => {
              const val = matrix.nodesMap[node.key] ?? 0;
              const isSelected =
                selectedZone === node.key ||
                selectedZone === resolveZoneKey(node.key);
              return (
                <g
                  key={node.key}
                  role="button"
                  tabIndex={0}
                  aria-label={`${node.label}: Arcana ${val}`}
                  className="cursor-pointer focus:outline-none"
                  onClick={() => onSelectZone(resolveZoneKey(node.key))}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectZone(resolveZoneKey(node.key));
                    }
                  }}
                >
                  {isSelected && (
                    <circle
                      cx={node.cx}
                      cy={node.cy}
                      r={node.r + 5}
                      fill="none"
                      stroke="#d9a441"
                      strokeWidth={3}
                    />
                  )}
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r={node.r}
                    fill={node.fill}
                    stroke={node.stroke}
                    strokeWidth={node.strokeWidth ?? 1.8}
                  />
                  <text
                    x={node.cx}
                    y={node.cy + node.fontSize * 0.35}
                    textAnchor="middle"
                    fill={node.textFill}
                    fontSize={node.fontSize}
                    fontWeight={700}
                    className="tabular-nums"
                  >
                    {val}
                  </text>
                  {node.ageTag && node.agePos && (
                    <text
                      x={node.agePos.x}
                      y={node.agePos.y}
                      textAnchor={node.agePos.anchor ?? 'middle'}
                      fontSize={11}
                      fontWeight={700}
                      fill="#0b172a"
                      className="tabular-nums"
                    >
                      {node.ageTag}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Nota kecil interaktiviti */}
      <p className="text-[11px] text-slate-500 text-center">
        Tekan mana-mana nod berwarna pada rajah untuk melihat tafsiran Bahasa Melayu terperinci.
      </p>
    </div>
  );
}
