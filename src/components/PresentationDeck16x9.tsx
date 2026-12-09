import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Home, CheckCircle2, AlertCircle } from 'lucide-react';
import { MPI_CONFIG } from '../data/mpiConfig';
import { MascotAvatar, SeedGlyph } from './ScientificVisuals';

export const PresentationDeck16x9: React.FC = () => {
  const [slideIdx, setSlideIdx] = useState<number>(0);
  const slides = MPI_CONFIG.slides16x9;
  const activeSlide = slides[slideIdx];

  const goHome = () => setSlideIdx(0);
  const goPrev = () => setSlideIdx((i) => Math.max(0, i - 1));
  const goNext = () => setSlideIdx((i) => Math.min(slides.length - 1, i + 1));

  return (
    <div className="space-y-8">
      {/* Live 16:9 Interactive Preview Stage */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs text-slate-500">
              Format B · Pratinjau Presentasi Interaktif 16:9 (13 Slide Ramping)
            </div>
            <h2 className="mt-0.5 text-xl font-bold text-slate-900">
              Simulasi Alur Slide Canva / PowerPoint
            </h2>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs text-slate-600 tabular-nums">
            Slide {activeSlide.number} / {slides.length}
          </div>
        </div>

        {/* 16:9 Aspect Frame */}
        <div className="aspect-video w-full overflow-hidden rounded-xl border border-slate-300 bg-slate-50 flex flex-col justify-between p-5 sm:p-8">
          {/* Slide Top */}
          <div className="flex items-center justify-between text-xs text-slate-500 border-b border-slate-200 pb-3">
            <span>{MPI_CONFIG.school} · {MPI_CONFIG.subject}</span>
            <span className="font-semibold text-teal-800">{activeSlide.babak}</span>
          </div>

          {/* Slide Body */}
          <div className="my-auto py-4 grid gap-6 md:grid-cols-12 items-center">
            <div className="md:col-span-7 space-y-3">
              <h3 className="text-lg sm:text-2xl font-bold tracking-tight text-slate-900 text-balance">
                {activeSlide.title}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                {activeSlide.text}
              </p>

              {/* Contextual Interactive Action per slide */}
              {activeSlide.number === 1 && (
                <button
                  type="button"
                  onClick={() => setSlideIdx(1)}
                  className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-teal-800"
                >
                  Mulai Pelajaran
                  <ChevronRight className="h-4 w-4" />
                </button>
              )}

              {activeSlide.number === 10 && (
                <div className="pt-2 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSlideIdx(10)}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
                  >
                    A. 75% Bulat &amp; Insulin Konvensional
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlideIdx(11)}
                    className="rounded-lg border border-teal-700 bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-900 hover:bg-teal-100"
                  >
                    B. 50% Bulat &amp; Rhizopus (Konvensional) / Insulin (Modern)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlideIdx(10)}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
                  >
                    C. Keduanya Bioteknologi Modern
                  </button>
                </div>
              )}

              {activeSlide.slideType === 'feedback_wrong' && (
                <button
                  type="button"
                  onClick={() => setSlideIdx(9)}
                  className="inline-flex items-center gap-2 rounded-lg bg-rose-700 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-rose-800"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Coba Lagi ke Slide 10
                </button>
              )}

              {activeSlide.slideType === 'feedback_correct' && (
                <button
                  type="button"
                  onClick={() => setSlideIdx(12)}
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-800"
                >
                  Lanjut ke Proyek &amp; Refleksi (Slide 13)
                  <ChevronRight className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Slide Right Visual Box */}
            <div className="md:col-span-5 rounded-xl border border-slate-200 bg-white p-4 space-y-3">
              <div className="flex items-center gap-3">
                {activeSlide.slideType === 'feedback_correct' ? (
                  <CheckCircle2 className="h-8 w-8 text-emerald-700 shrink-0" />
                ) : activeSlide.slideType === 'feedback_wrong' ? (
                  <AlertCircle className="h-8 w-8 text-rose-700 shrink-0" />
                ) : activeSlide.number % 2 === 0 ? (
                  <MascotAvatar role="ahli_gizi" size={44} />
                ) : (
                  <MascotAvatar role="dokter" size={44} />
                )}
                <div className="text-xs font-semibold text-slate-900">
                  Deskripsi Visual Slide {activeSlide.number}
                </div>
              </div>
              <p className="text-xs leading-relaxed text-slate-600">
                {activeSlide.visualDescription}
              </p>
              <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                <SeedGlyph shape="bulat" color="kuning" size={20} />
                <SeedGlyph shape="bulat" color="hijau" size={20} />
                <SeedGlyph shape="kisut" color="kuning" size={20} />
                <SeedGlyph shape="kisut" color="hijau" size={20} />
                <span className="text-xs text-slate-500">Ikon genetika inklusif</span>
              </div>
            </div>
          </div>

          {/* Slide Bottom Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3">
            <div className="text-xs text-slate-500">
              Catatan Guru: <span className="text-slate-700">{activeSlide.teacherNote}</span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={goHome}
                className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
              >
                <Home className="h-3.5 w-3.5" />
                Beranda
              </button>
              <button
                type="button"
                onClick={goPrev}
                disabled={slideIdx === 0}
                className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Kembali
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={slideIdx === slides.length - 1}
                className="inline-flex items-center gap-1 rounded-md bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-800 disabled:opacity-40"
              >
                Lanjut
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Slide quick selector */}
        <div className="flex flex-wrap gap-1.5">
          {slides.map((s, idx) => (
            <button
              key={s.number}
              type="button"
              onClick={() => setSlideIdx(idx)}
              className={`rounded-md border px-2.5 py-1 text-xs font-mono font-semibold transition-colors ${
                idx === slideIdx
                  ? 'border-teal-700 bg-teal-700 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {s.number}
            </button>
          ))}
        </div>
      </section>

      {/* Complete Storyboard Table */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            Storyboard Lengkap 13 Slide (Siap Terapkan di Canva / PowerPoint)
          </h3>
          <p className="text-sm text-slate-600">
            Alur navigasi terpasang pada setiap slide (Beranda / Kembali / Lanjut), termasuk cabang Slide 11 (Umpan Balik Salah) dan Slide 12 (Umpan Balik Benar).
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="p-3 w-14">Slide</th>
                <th className="p-3 w-36">Babak</th>
                <th className="p-3">Judul &amp; Teks Ringkas</th>
                <th className="p-3">Deskripsi Visual &amp; Interaksi</th>
                <th className="p-3">Catatan Guru</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {slides.map((s, idx) => (
                <tr
                  key={s.number}
                  onClick={() => setSlideIdx(idx)}
                  className={`cursor-pointer transition-colors hover:bg-slate-50 ${
                    idx === slideIdx ? 'bg-teal-50/60' : ''
                  }`}
                >
                  <td className="p-3 font-mono font-bold tabular-nums text-slate-900">{s.number}</td>
                  <td className="p-3 text-xs font-semibold text-teal-800">{s.babak}</td>
                  <td className="p-3">
                    <div className="font-bold text-slate-900">{s.title}</div>
                    <div className="mt-1 text-xs leading-relaxed text-slate-600">{s.text}</div>
                  </td>
                  <td className="p-3 text-xs leading-relaxed text-slate-700">
                    <div><strong>Visual:</strong> {s.visualDescription}</div>
                    <div className="mt-1"><strong>Interaksi:</strong> {s.interactiveElement}</div>
                    <div className="mt-1 text-slate-500"><strong>Navigasi:</strong> {s.navigation}</div>
                  </td>
                  <td className="p-3 text-xs leading-relaxed text-slate-600">{s.teacherNote}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Asset List for Canva / PPT */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
        <h3 className="text-lg font-bold text-slate-900">
          Daftar Aset Visual &amp; Kata Kunci Pencarian (Canva / PowerPoint)
        </h3>
        <div className="grid gap-3 md:grid-cols-2">
          {MPI_CONFIG.visualAssets.map((asset) => (
            <div key={asset.slot} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-sm font-bold text-slate-900">{asset.slot}</div>
              <div className="mt-1 font-mono text-xs text-teal-800">
                Kata kunci: {asset.keywords}
              </div>
              <div className="mt-1 text-xs text-slate-600">Pemakaian: {asset.usage}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
