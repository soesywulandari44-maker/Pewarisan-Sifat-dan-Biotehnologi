import React, { useState } from 'react';

const AHLI_GIZI_PHOTO = '/assets/aistudio/Gemini_Generated_Image_kqvz4dkqvz4dkqvz__1__d992aec2.jfif';

export const MascotAvatar: React.FC<{ role: 'dokter' | 'ahli_gizi'; size?: number }> = ({
  role,
  size = 48,
}) => {
  const [imgError, setImgError] = useState(false);

  if (role === 'dokter') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Ilustrasi dr. Arya"
        className="shrink-0"
      >
        <rect width="64" height="64" rx="14" fill="#E0F2FE" />
        {/* Coat */}
        <path d="M14 62C14 48 22 42 32 42C42 42 50 48 50 62H14Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
        {/* Tie / Shirt */}
        <path d="M27 43L32 54L37 43H27Z" fill="#0284C7" />
        {/* Stethoscope */}
        <path d="M21 44C21 53 26 57 32 57C38 57 43 53 43 44" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="43" cy="54" r="3" fill="#0F766E" />
        {/* Head */}
        <circle cx="32" cy="27" r="12" fill="#FDE6D2" stroke="#0369A1" strokeWidth="1.8" />
        {/* Hair */}
        <path d="M20 26C20 18 25 14 32 14C39 14 44 18 44 26C41 21 37 19 32 19C27 19 23 21 20 26Z" fill="#1E293B" />
        {/* Glasses */}
        <rect x="23" y="24" width="7" height="5" rx="1.5" stroke="#0F172A" strokeWidth="1.5" fill="#FFFFFF" fillOpacity="0.4" />
        <rect x="34" y="24" width="7" height="5" rx="1.5" stroke="#0F172A" strokeWidth="1.5" fill="#FFFFFF" fillOpacity="0.4" />
        <line x1="30" y1="26.5" x2="34" y2="26.5" stroke="#0F172A" strokeWidth="1.5" />
        {/* Smile */}
        <path d="M28 33C30 35 34 35 36 33" stroke="#9A3412" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (!imgError) {
    const sizeClass = size <= 44 ? 'h-11 w-11' : 'h-12 w-12';
    return (
      <div
        className={`${sizeClass} shrink-0 overflow-hidden rounded-xl border border-teal-200 bg-teal-50`}
      >
        <img
          src={AHLI_GIZI_PHOTO}
          alt="Foto Sari, S.Gz. — Ahli Gizi Pangan Lokal"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-[50%_43%] scale-150 origin-[50%_44%]"
        />
      </div>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Ilustrasi Sari, S.Gz."
      className="shrink-0"
    >
      <rect width="64" height="64" rx="14" fill="#CCFBF1" />
      <path d="M14 62C14 48 22 42 32 42C42 42 50 48 50 62H14Z" fill="#0F766E" stroke="#115E59" strokeWidth="2" />
      <path d="M26 42L32 50L38 42" fill="#F0FDFA" />
      <path d="M39 52C39 49 42 48 44 48C44 51 42 53 39 52Z" fill="#A7F3D0" />
      <path d="M17 30C17 18 23 12 32 12C41 12 47 18 47 30C47 39 42 45 32 45C22 45 17 39 17 30Z" fill="#0D9488" stroke="#115E59" strokeWidth="1.6" />
      <circle cx="32" cy="28" r="10.5" fill="#FDE6D2" />
      <circle cx="28" cy="27" r="1.4" fill="#1E293B" />
      <circle cx="36" cy="27" r="1.4" fill="#1E293B" />
      <path d="M28.5 32.5C30.5 34.5 33.5 34.5 35.5 32.5" stroke="#9A3412" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
};

export const MascotHint: React.FC<{
  role: 'dokter' | 'ahli_gizi';
  name: string;
  title?: string;
  message: string;
}> = ({ role, name, title, message }) => {
  return (
    <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-4">
      <MascotAvatar role={role} size={44} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
          <span className="font-semibold text-slate-900">{name}</span>
          {title && (
            <>
              <span aria-hidden="true">·</span>
              <span>{title}</span>
            </>
          )}
        </div>
        <p className="mt-1 text-sm leading-relaxed text-slate-700">{message}</p>
      </div>
    </div>
  );
};

export const SeedGlyph: React.FC<{
  shape: 'bulat' | 'kisut';
  color: 'kuning' | 'hijau';
  size?: number;
}> = ({ shape, color, size = 28 }) => {
  const fill = color === 'kuning' ? '#FBBF24' : '#10B981';
  const stroke = color === 'kuning' ? '#B45309' : '#065F46';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={`Biji ${shape} ${color}`}
      className="shrink-0"
    >
      {shape === 'bulat' ? (
        <>
          <circle cx="16" cy="16" r="12" fill={fill} stroke={stroke} strokeWidth="2" />
          <path d="M11 11C12.5 9.5 14.5 9 16 9" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
        </>
      ) : (
        <>
          <path
            d="M16 4L21 6.5L26 10L25 16L27 21L21 26L15 27L9 25L5 19L7 13L6 8L11 6L16 4Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M11 13L15 17L12 21M18 11L21 15L18 20" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" opacity="0.7" />
        </>
      )}
      {color === 'hijau' && (
        <circle cx="16" cy="16" r="2.2" fill="#064E3B" opacity="0.55" />
      )}
    </svg>
  );
};

export const GeneticHierarchyDiagram: React.FC<{
  level: number;
  onSelectLevel: (level: number) => void;
}> = ({ level, onSelectLevel }) => {
  const nodes = [
    { id: 0, label: '1. Sel', sub: 'Unit terkecil makhluk hidup', color: '#0284C7' },
    { id: 1, label: '2. Nukleus', sub: 'Inti sel penyimpan informasi', color: '#0369A1' },
    { id: 2, label: '3. Kromosom', sub: 'Kemasan padat DNA saat membelah', color: '#0F766E' },
    { id: 3, label: '4. DNA', sub: 'Untai ganda penyimpan kode', color: '#0D9488' },
    { id: 4, label: '5. Gen', sub: 'Segmen DNA penentu satu sifat', color: '#D97706' },
  ];

  return (
    <div className="space-y-4">
      <svg
        viewBox="0 0 680 260"
        className="w-full rounded-xl border border-slate-200 bg-slate-50"
        role="img"
        aria-label="Diagram hierarki Sel, Nukleus, Kromosom, DNA, dan Gen"
      >
        {/* 1. Sel */}
        <g
          onClick={() => onSelectLevel(0)}
          className="cursor-pointer"
          opacity={level === 0 ? 1 : 0.72}
        >
          <ellipse
            cx="95"
            cy="130"
            rx="72"
            ry="88"
            fill="#E0F2FE"
            stroke={level === 0 ? '#0284C7' : '#7DD3FC'}
            strokeWidth={level === 0 ? 3.5 : 2}
          />
          <text x="95" y="30" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">
            1. Sel
          </text>
          {/* 2. Nukleus inside Sel */}
          <circle
            cx="95"
            cy="130"
            r="36"
            fill="#BAE6FD"
            stroke={level === 1 ? '#0369A1' : '#38BDF8'}
            strokeWidth={level === 1 ? 3.5 : 2}
            onClick={(e) => {
              e.stopPropagation();
              onSelectLevel(1);
            }}
          />
          <text x="95" y="134" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0C4A6E">
            2. Inti Sel
          </text>
        </g>

        {/* Connector 1 -> 2 */}
        <path d="M131 116L220 75" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="4 4" />
        <path d="M131 144L220 185" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="4 4" />

        {/* 3. Kromosom */}
        <g
          onClick={() => onSelectLevel(2)}
          className="cursor-pointer"
          opacity={level === 2 ? 1 : 0.78}
        >
          <rect
            x="220"
            y="54"
            width="120"
            height="152"
            rx="14"
            fill="#FFFFFF"
            stroke={level === 2 ? '#0F766E' : '#CBD5E1'}
            strokeWidth={level === 2 ? 3 : 1.5}
          />
          <text x="280" y="76" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">
            3. Kromosom
          </text>
          {/* X chromosome arms */}
          <path
            d="M254 96C262 114 274 125 280 130C274 135 262 146 254 176"
            stroke="#0F766E"
            strokeWidth="12"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M306 96C298 114 286 125 280 130C286 135 298 146 306 176"
            stroke="#14B8A6"
            strokeWidth="12"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="280" cy="130" r="6" fill="#0F172A" />
          <text x="280" y="196" textAnchor="middle" fontSize="10" fill="#475569">
            Pasangan Alel B / b
          </text>
        </g>

        {/* Connector 3 -> 4 */}
        <path d="M340 112L398 76" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="4 4" />
        <path d="M340 148L398 184" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="4 4" />

        {/* 4. DNA & 5. Gen */}
        <g
          onClick={() => onSelectLevel(3)}
          className="cursor-pointer"
        >
          <rect
            x="398"
            y="42"
            width="258"
            height="176"
            rx="14"
            fill="#FFFFFF"
            stroke={level === 3 || level === 4 ? '#0D9488' : '#CBD5E1'}
            strokeWidth={level === 3 || level === 4 ? 3 : 1.5}
          />
          <text x="527" y="66" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">
            4. Untai DNA &amp; 5. Segmen Gen
          </text>

          {/* Double helix wave */}
          <path
            d="M420 120 Q450 85 480 120 T540 120 T600 120 T636 120"
            stroke="#0284C7"
            strokeWidth="4"
            fill="none"
          />
          <path
            d="M420 120 Q450 155 480 120 T540 120 T600 120 T636 120"
            stroke="#0F766E"
            strokeWidth="4"
            fill="none"
          />
          {/* Base pair rungs */}
          {[436, 452, 468, 496, 512, 528, 556, 572, 588, 616].map((x) => (
            <line
              key={x}
              x1={x}
              y1="106"
              x2={x}
              y2="134"
              stroke="#94A3B8"
              strokeWidth="2"
            />
          ))}

          {/* Highlighted Gene segment */}
          <g
            onClick={(e) => {
              e.stopPropagation();
              onSelectLevel(4);
            }}
            className="cursor-pointer"
          >
            <rect
              x="485"
              y="88"
              width="105"
              height="64"
              rx="8"
              fill="#FEF3C7"
              fillOpacity={level === 4 ? 0.65 : 0.35}
              stroke="#D97706"
              strokeWidth={level === 4 ? 2.5 : 1.5}
              strokeDasharray="4 2"
            />
            <text x="537" y="172" textAnchor="middle" fontSize="11" fontWeight="700" fill="#B45309">
              5. Gen B (Bentuk Biji)
            </text>
            <text x="537" y="190" textAnchor="middle" fontSize="10" fill="#475569">
              Potongan DNA pemberi instruksi sifat
            </text>
          </g>
        </g>
      </svg>

      {/* Interactive stepper buttons */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        {nodes.map((node) => {
          const active = level === node.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => onSelectLevel(node.id)}
              className={`rounded-lg border px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                active
                  ? 'border-teal-700 bg-teal-50 text-teal-950'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <div className="text-xs font-bold whitespace-nowrap">{node.label}</div>
              <div className="mt-0.5 text-xs leading-snug text-slate-600">{node.sub}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const FermentationVisual: React.FC<{
  microbe: 'rhizopus' | 'saccharomyces' | 'lactobacillus';
  tempC: number;
  hours: number;
  oxygenOpen: boolean;
}> = ({ microbe, tempC, hours, oxygenOpen }) => {
  // Calculate realistic simulation status
  const isOptimalTemp =
    microbe === 'rhizopus'
      ? tempC >= 28 && tempC <= 35
      : microbe === 'saccharomyces'
      ? tempC >= 26 && tempC <= 33
      : tempC >= 37 && tempC <= 43;

  const isTooHot = tempC > (microbe === 'lactobacillus' ? 48 : 40);
  const isTooCold = tempC < 22;
  const oxygenMismatch = microbe === 'rhizopus' && !oxygenOpen;

  let statusLabel = 'OPTIMAL · AKTIF';
  let statusColor = '#059669';
  let bgTint = '#ECFDF5';
  let hyphaeDensity = Math.min(1, hours / 36);

  if (isTooHot) {
    statusLabel = 'TERLALU PANAS · RUSAK';
    statusColor = '#DC2626';
    bgTint = '#FEF2F2';
    hyphaeDensity = 0.15;
  } else if (oxygenMismatch) {
    statusLabel = 'KEDAP UDARA · PEMBUSUKAN';
    statusColor = '#DC2626';
    bgTint = '#FEF2F2';
    hyphaeDensity = 0.2;
  } else if (isTooCold || hours < 12) {
    statusLabel = 'LAMBAT · BELUM MATANG';
    statusColor = '#D97706';
    bgTint = '#FFFBEB';
    hyphaeDensity = 0.35;
  } else if (!isOptimalTemp) {
    statusLabel = 'KURANG OPTIMAL';
    statusColor = '#D97706';
    bgTint = '#FFFBEB';
    hyphaeDensity = 0.55;
  }

  const productTitle =
    microbe === 'rhizopus'
      ? 'Tempe Kedelai (Rhizopus oligosporus)'
      : microbe === 'saccharomyces'
      ? 'Tape Singkong (Saccharomyces cerevisiae)'
      : 'Yoghurt Susu (Lactobacillus bulgaricus)';

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
        <div>
          <div className="text-xs text-slate-500">Data Simulasi Proses Biologis</div>
          <div className="text-sm font-bold text-slate-900">{productTitle}</div>
        </div>
        <div
          className="text-xs font-bold tracking-wide font-mono px-2.5 py-1 rounded-md border"
          style={{ color: statusColor, backgroundColor: bgTint, borderColor: statusColor }}
        >
          {statusLabel}
        </div>
      </div>

      <svg
        viewBox="0 0 520 180"
        className="mt-3 w-full rounded-lg border border-slate-100 bg-slate-50"
        role="img"
        aria-label={`Visualisasi simulasi ${productTitle} pada suhu ${tempC} derajat Celsius`}
      >
        {/* Left: Substrate container */}
        <rect x="24" y="28" width="190" height="124" rx="12" fill={bgTint} stroke={statusColor} strokeWidth="2" />
        {/* Air holes for Rhizopus */}
        {microbe === 'rhizopus' &&
          [55, 95, 135, 175].map((x) => (
            <circle
              key={x}
              cx={x}
              cy="28"
              r="3.5"
              fill={oxygenOpen ? '#0284C7' : '#94A3B8'}
            />
          ))}
        {/* Soybeans / Cassava / Milk visuals */}
        {microbe === 'rhizopus' && (
          <g>
            {[
              [55, 65], [90, 62], [128, 66], [165, 64],
              [68, 95], [108, 92], [148, 97], [182, 92],
              [55, 125], [95, 126], [135, 122], [172, 125],
            ].map(([cx, cy], idx) => (
              <ellipse key={idx} cx={cx} cy={cy} rx="12" ry="8" fill="#FDE68A" stroke="#B45309" strokeWidth="1.5" />
            ))}
            {/* Hyphae network */}
            {hyphaeDensity > 0.4 && !isTooHot && !oxygenMismatch && (
              <g stroke="#FFFFFF" strokeWidth={hyphaeDensity > 0.7 ? 2.5 : 1.5} opacity={0.9}>
                <path d="M45 65 Q90 48 140 68 T190 65" fill="none" />
                <path d="M45 95 Q100 80 150 98 T192 92" fill="none" />
                <path d="M48 125 Q110 108 165 126" fill="none" />
                <path d="M70 50 L78 135 M120 48 L128 138 M165 52 L160 135" fill="none" />
              </g>
            )}
          </g>
        )}
        {microbe === 'saccharomyces' && (
          <g>
            <rect x="44" y="54" width="66" height="36" rx="8" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="1.5" />
            <rect x="122" y="58" width="68" height="34" rx="8" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="1.5" />
            <rect x="68" y="100" width="96" height="34" rx="8" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="1.5" />
            {hyphaeDensity > 0.35 && !isTooHot && (
              <g fill="#0F766E" opacity="0.6">
                <circle cx="62" cy="70" r="3" />
                <circle cx="155" cy="76" r="3.5" />
                <circle cx="115" cy="116" r="3" />
              </g>
            )}
          </g>
        )}
        {microbe === 'lactobacillus' && (
          <g>
            <rect x="38" y="55" width="162" height="84" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <text x="119" y="96" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0F172A">
              Asam Laktat Terbentuk
            </text>
            <text x="119" y="114" textAnchor="middle" fontSize="10" fill="#475569">
              {isTooHot ? 'Bakteri mati (protein menggumpal rusak)' : hours >= 12 ? 'pH turun ±4.5 (kental & segar)' : 'Inkubasi awal'}
            </text>
          </g>
        )}

        {/* Right: Parameters & biological effect */}
        <g>
          <text x="236" y="46" fontSize="12" fontWeight="700" fill="#0F172A">
            Kondisi Variabel Lab:
          </text>
          <text x="236" y="70" fontSize="11" fill="#334155">
            • Suhu ruang: {tempC} °C
          </text>
          <text x="236" y="90" fontSize="11" fill="#334155">
            • Waktu inkubasi: {hours} jam
          </text>
          <text x="236" y="110" fontSize="11" fill="#334155">
            • Akses udara: {oxygenOpen ? 'Tersedia (berpori)' : 'Tertutup rapat (anaerob)'}
          </text>
          <line x1="236" y1="124" x2="495" y2="124" stroke="#E2E8F0" strokeWidth="1" />
          <text x="236" y="144" fontSize="11" fontWeight="600" fill={statusColor}>
            {isTooHot
              ? 'Enzim mikroba rusak (denaturasi); bakteri pembusuk dominan.'
              : oxygenMismatch
              ? 'Rhizopus butuh oksigen; plastik tanpa lubang memicu bau busuk.'
              : isTooCold
              ? 'Suhu terlalu dingin memperlambat pertumbuhan hifa/fermentasi.'
              : hours < 18 && microbe === 'rhizopus'
              ? 'Miselia baru mulai tumbuh; lanjutkan inkubasi ±24–36 jam.'
              : 'Pertumbuhan mikroba seimbang menghasilkan tekstur & gizi optimal.'}
          </text>
        </g>
      </svg>
    </div>
  );
};
