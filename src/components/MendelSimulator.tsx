import React, { useMemo, useState } from 'react';
import { SeedGlyph } from './ScientificVisuals';

type MonoGenotype = 'BB' | 'Bb' | 'bb';
type DiGenotype = 'BBKK' | 'BbKk' | 'bbkk' | 'Bbkk' | 'bbKk';

const MONO_OPTIONS: { value: MonoGenotype; label: string }[] = [
  { value: 'BB', label: 'BB (Bulat Homozigot)' },
  { value: 'Bb', label: 'Bb (Bulat Heterozigot)' },
  { value: 'bb', label: 'bb (Kisut Homozigot)' },
];

const DI_OPTIONS: { value: DiGenotype; label: string }[] = [
  { value: 'BbKk', label: 'BbKk (Bulat Kuning Heterozigot)' },
  { value: 'BBKK', label: 'BBKK (Bulat Kuning Homozigot)' },
  { value: 'bbkk', label: 'bbkk (Kisut Hijau Homozigot)' },
  { value: 'Bbkk', label: 'Bbkk (Bulat Hijau)' },
  { value: 'bbKk', label: 'bbKk (Kisut Kuning)' },
];

function getMonoGametes(g: MonoGenotype): [string, string] {
  return [g[0], g[1]];
}

function combineMono(a: string, b: string): MonoGenotype {
  const pair = [a, b].sort((x, y) => (x === y ? 0 : x === 'B' ? -1 : 1));
  return `${pair[0]}${pair[1]}` as MonoGenotype;
}

function getDiGametes(g: DiGenotype): string[] {
  const bAlleles = [g[0], g[1]];
  const kAlleles = [g[2], g[3]];
  const res: string[] = [];
  for (const b of bAlleles) {
    for (const k of kAlleles) {
      res.push(`${b}${k}`);
    }
  }
  return res;
}

function combineDi(g1: string, g2: string): {
  genotype: string;
  shape: 'bulat' | 'kisut';
  color: 'kuning' | 'hijau';
  phenotypeKey: string;
} {
  const bPair = [g1[0], g2[0]].sort((x, y) => (x === y ? 0 : x === 'B' ? -1 : 1)).join('');
  const kPair = [g1[1], g2[1]].sort((x, y) => (x === y ? 0 : x === 'K' ? -1 : 1)).join('');
  const shape = bPair.includes('B') ? 'bulat' : 'kisut';
  const color = kPair.includes('K') ? 'kuning' : 'hijau';
  const phenotypeKey = `${shape === 'bulat' ? 'Bulat' : 'Kisut'} ${color === 'kuning' ? 'Kuning' : 'Hijau'}`;
  return { genotype: `${bPair}${kPair}`, shape, color, phenotypeKey };
}

export const MendelSimulator: React.FC = () => {
  const [mode, setMode] = useState<'mono' | 'di'>('mono');
  const [monoP1, setMonoP1] = useState<MonoGenotype>('Bb');
  const [monoP2, setMonoP2] = useState<MonoGenotype>('Bb');
  const [diP1, setDiP1] = useState<DiGenotype>('BbKk');
  const [diP2, setDiP2] = useState<DiGenotype>('BbKk');
  const [highlightedPhenotype, setHighlightedPhenotype] = useState<string | null>(null);

  const monoData = useMemo(() => {
    const g1 = getMonoGametes(monoP1);
    const g2 = getMonoGametes(monoP2);
    const grid = g1.map((a) => g2.map((b) => combineMono(a, b)));
    const counts = { BB: 0, Bb: 0, bb: 0 };
    grid.flat().forEach((g) => {
      counts[g] += 1;
    });
    const bulat = counts.BB + counts.Bb;
    const kisut = counts.bb;
    return { g1, g2, grid, counts, bulat, kisut };
  }, [monoP1, monoP2]);

  const diData = useMemo(() => {
    const g1 = getDiGametes(diP1);
    const g2 = getDiGametes(diP2);
    const grid = g1.map((a) => g2.map((b) => combineDi(a, b)));
    const phenoCounts: Record<string, number> = {
      'Bulat Kuning': 0,
      'Bulat Hijau': 0,
      'Kisut Kuning': 0,
      'Kisut Hijau': 0,
    };
    grid.flat().forEach((cell) => {
      phenoCounts[cell.phenotypeKey] += 1;
    });
    return { g1, g2, grid, phenoCounts };
  }, [diP1, diP2]);

  return (
    <div className="space-y-5">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-base font-bold text-slate-900">
            Simulator Persilangan Kedelai &amp; Edamame Lokal
          </h4>
          <p className="text-sm text-slate-600">
            Ubah genotipe kedua induk (P) untuk mengamati pemisahan gamet dan peluang keturunan (F1/F2).
          </p>
        </div>
        <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => {
              setMode('mono');
              setHighlightedPhenotype(null);
            }}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              mode === 'mono'
                ? 'bg-white text-teal-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Monohibrid (Mendel I)
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('di');
              setHighlightedPhenotype(null);
            }}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              mode === 'di'
                ? 'bg-white text-teal-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Dihibrid (Mendel II)
          </button>
        </div>
      </div>

      {mode === 'mono' ? (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Controls & Ratios */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
              <div className="text-xs font-semibold text-slate-500">Pilih Genotipe Induk (P)</div>
              <div>
                <label htmlFor="mono-p1" className="block text-xs font-medium text-slate-700">
                  Induk 1 (B = Bulat, b = Kisut)
                </label>
                <select
                  id="mono-p1"
                  value={monoP1}
                  onChange={(e) => setMonoP1(e.target.value as MonoGenotype)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                >
                  {MONO_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <div className="mt-1.5 flex items-center gap-2 text-xs text-slate-600">
                  <span>Gamet (Segregasi):</span>
                  <span className="font-mono font-semibold text-teal-800">
                    {monoData.g1[0]} dan {monoData.g1[1]}
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100">
                <label htmlFor="mono-p2" className="block text-xs font-medium text-slate-700">
                  Induk 2
                </label>
                <select
                  id="mono-p2"
                  value={monoP2}
                  onChange={(e) => setMonoP2(e.target.value as MonoGenotype)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                >
                  {MONO_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <div className="mt-1.5 flex items-center gap-2 text-xs text-slate-600">
                  <span>Gamet (Segregasi):</span>
                  <span className="font-mono font-semibold text-teal-800">
                    {monoData.g2[0]} dan {monoData.g2[1]}
                  </span>
                </div>
              </div>
            </div>

            {/* Live Ratio Summary */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
              <div className="text-xs font-semibold text-slate-500">Hasil Peluang Keturunan (4 Kotak)</div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-lg bg-slate-50 p-3 border border-slate-100">
                  <div className="flex items-center gap-2">
                    <SeedGlyph shape="bulat" color="kuning" size={22} />
                    <span className="font-semibold text-slate-900">Biji Bulat</span>
                  </div>
                  <div className="mt-1 font-mono text-lg font-bold tabular-nums text-teal-800">
                    {monoData.bulat}/4 ({monoData.bulat * 25}%)
                  </div>
                </div>
                <div className="rounded-lg bg-slate-50 p-3 border border-slate-100">
                  <div className="flex items-center gap-2">
                    <SeedGlyph shape="kisut" color="kuning" size={22} />
                    <span className="font-semibold text-slate-900">Biji Kisut</span>
                  </div>
                  <div className="mt-1 font-mono text-lg font-bold tabular-nums text-amber-700">
                    {monoData.kisut}/4 ({monoData.kisut * 25}%)
                  </div>
                </div>
              </div>
              <div className="text-xs text-slate-700 font-mono tabular-nums pt-1 border-t border-slate-100">
                Rasio Genotipe: BB ({monoData.counts.BB}) : Bb ({monoData.counts.Bb}) : bb ({monoData.counts.bb})
              </div>
            </div>
          </div>

          {/* 2x2 Punnett Square */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between text-xs text-slate-500">
                <span>Papan Catur Punnett 2×2 (Hukum Mendel I)</span>
                <span className="font-mono">P: {monoP1} × {monoP2}</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-center">
                  <thead>
                    <tr>
                      <th className="w-20 border border-slate-200 bg-slate-50 p-2 text-xs font-semibold text-slate-600">
                        Gamet
                      </th>
                      {monoData.g2.map((gamet, idx) => (
                        <th
                          key={idx}
                          className="border border-slate-200 bg-sky-50 p-2.5 font-mono text-sm font-bold text-sky-900"
                        >
                          {gamet}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {monoData.g1.map((gametRow, rIdx) => (
                      <tr key={rIdx}>
                        <th className="border border-slate-200 bg-teal-50 p-2.5 font-mono text-sm font-bold text-teal-900">
                          {gametRow}
                        </th>
                        {monoData.grid[rIdx].map((geno, cIdx) => {
                          const isBulat = geno.includes('B');
                          return (
                            <td
                              key={cIdx}
                              className="border border-slate-200 bg-white p-4"
                            >
                              <div className="flex flex-col items-center gap-1.5">
                                <SeedGlyph shape={isBulat ? 'bulat' : 'kisut'} color="kuning" size={32} />
                                <span className="font-mono text-base font-bold text-slate-900">{geno}</span>
                                <span className="text-xs text-slate-600">
                                  {isBulat ? 'Biji Bulat' : 'Biji Kisut'}
                                </span>
                              </div>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-500">
                Batas model (data simulasi): Rasio menunjukkan peluang teoritis pada jumlah keturunan besar dengan dominansi penuh. Di kebun nyata, jumlah biji tetap dipengaruhi kesuburan tanah dan faktor lingkungan.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Controls & 9:3:3:1 Breakdown */}
          <div className="space-y-4 lg:col-span-4">
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
              <div className="text-xs font-semibold text-slate-500">
                Pilih Induk Dihibrid (B = Bulat, b = Kisut; K = Kuning, k = Hijau)
              </div>
              <div>
                <label htmlFor="di-p1" className="block text-xs font-medium text-slate-700">
                  Induk 1
                </label>
                <select
                  id="di-p1"
                  value={diP1}
                  onChange={(e) => {
                    setDiP1(e.target.value as DiGenotype);
                    setHighlightedPhenotype(null);
                  }}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                >
                  {DI_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <div className="mt-1 text-xs font-mono text-teal-800">
                  Gamet: {diData.g1.join(', ')}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100">
                <label htmlFor="di-p2" className="block text-xs font-medium text-slate-700">
                  Induk 2
                </label>
                <select
                  id="di-p2"
                  value={diP2}
                  onChange={(e) => {
                    setDiP2(e.target.value as DiGenotype);
                    setHighlightedPhenotype(null);
                  }}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                >
                  {DI_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <div className="mt-1 text-xs font-mono text-sky-800">
                  Gamet: {diData.g2.join(', ')}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">Klik Fenotipe untuk Sorot Tabel</span>
                {highlightedPhenotype && (
                  <button
                    type="button"
                    onClick={() => setHighlightedPhenotype(null)}
                    className="text-xs font-medium text-teal-700 hover:underline"
                  >
                    Reset Sorotan
                  </button>
                )}
              </div>
              {(
                [
                  { key: 'Bulat Kuning', shape: 'bulat', color: 'kuning' },
                  { key: 'Bulat Hijau', shape: 'bulat', color: 'hijau' },
                  { key: 'Kisut Kuning', shape: 'kisut', color: 'kuning' },
                  { key: 'Kisut Hijau', shape: 'kisut', color: 'hijau' },
                ] as const
              ).map((item) => {
                const count = diData.phenoCounts[item.key] || 0;
                const active = highlightedPhenotype === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setHighlightedPhenotype(active ? null : item.key)}
                    className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-sm transition-colors ${
                      active
                        ? 'border-teal-700 bg-teal-50 text-teal-950'
                        : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <SeedGlyph shape={item.shape} color={item.color} size={20} />
                      <span className="font-medium">{item.key}</span>
                    </span>
                    <span className="font-mono font-bold tabular-nums">{count}/16</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4x4 Punnett Square */}
          <div className="lg:col-span-8">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span>Papan Catur Punnett 4×4 (Hukum Asortasi Bebas)</span>
                <span className="font-mono">
                  Rasio Fenotipe: {diData.phenoCounts['Bulat Kuning']} : {diData.phenoCounts['Bulat Hijau']} :{' '}
                  {diData.phenoCounts['Kisut Kuning']} : {diData.phenoCounts['Kisut Hijau']}
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[440px] border-collapse text-center">
                  <thead>
                    <tr>
                      <th className="border border-slate-200 bg-slate-50 p-2 text-xs font-semibold text-slate-600">
                        Gamet
                      </th>
                      {diData.g2.map((g, i) => (
                        <th key={i} className="border border-slate-200 bg-sky-50 p-2 font-mono text-xs font-bold text-sky-900">
                          {g}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {diData.g1.map((gRow, rIdx) => (
                      <tr key={rIdx}>
                        <th className="border border-slate-200 bg-teal-50 p-2 font-mono text-xs font-bold text-teal-900">
                          {gRow}
                        </th>
                        {diData.grid[rIdx].map((cell, cIdx) => {
                          const dimmed =
                            highlightedPhenotype !== null && highlightedPhenotype !== cell.phenotypeKey;
                          const matched = highlightedPhenotype === cell.phenotypeKey;
                          return (
                            <td
                              key={cIdx}
                              className={`border border-slate-200 p-2 transition-opacity ${
                                matched ? 'bg-teal-50 ring-1 ring-inset ring-teal-600' : 'bg-white'
                              } ${dimmed ? 'opacity-30' : 'opacity-100'}`}
                            >
                              <div className="flex flex-col items-center gap-1">
                                <SeedGlyph shape={cell.shape} color={cell.color} size={22} />
                                <span className="font-mono text-xs font-bold text-slate-900">{cell.genotype}</span>
                              </div>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs text-slate-500">
                Asumsi model: Kedua pasang alel (B/b dan K/k) berada pada kromosom berbeda atau tidak saling terpaut (*independent assortment*).
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
