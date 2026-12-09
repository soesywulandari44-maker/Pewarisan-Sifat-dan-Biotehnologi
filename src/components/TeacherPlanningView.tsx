import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { MPI_CONFIG } from '../data/mpiConfig';

export const TeacherPlanningView: React.FC = () => {
  const { langkah0, qualityChecklist, teacherGuide } = MPI_CONFIG;

  return (
    <div className="space-y-8">
      {/* Langkah 0: Perencanaan Keilmuan */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-8 space-y-6">
        <div className="border-b border-slate-200 pb-4">
          <div className="text-xs text-slate-500">
            Keluaran 1 · {MPI_CONFIG.school} · {MPI_CONFIG.referenceNote}
          </div>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
            Langkah 0: Perencanaan Keilmuan
          </h2>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="text-xs font-semibold text-slate-500">1. Konsep Inti (Big Idea)</div>
          <p className="mt-1 text-base font-medium leading-relaxed text-slate-900">
            {langkah0.konsepInti}
          </p>
        </div>

        {/* Subkonsep 5 Pertemuan */}
        <div className="space-y-3">
          <h3 className="text-base font-bold text-slate-900">
            Pemetaan Tujuan Pembelajaran (5 Pertemuan × 2 JP)
          </h3>
          <div className="grid gap-3 md:grid-cols-2">
            {langkah0.subkonsep.map((sub) => (
              <div key={sub.pertemuan} className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="text-xs font-bold text-teal-800">{sub.pertemuan}</div>
                <div className="mt-1 text-sm font-semibold text-slate-900">{sub.tujuan}</div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{sub.pokok}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Prasyarat & Interaksi Utama */}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="text-xs font-bold text-slate-700">2. Prasyarat Pengetahuan Siswa</div>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{langkah0.prasyarat}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="text-xs font-bold text-slate-700">5. Satu Interaksi Utama &amp; Alasannya</div>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{langkah0.interaksiUtama}</p>
          </div>
        </div>

        {/* Miskonsepsi */}
        <div className="space-y-3">
          <h3 className="text-base font-bold text-slate-900">
            3. Miskonsepsi Umum yang Diluruskan
          </h3>
          <div className="grid gap-3 md:grid-cols-2">
            {langkah0.miskonsepsi.map((m, i) => (
              <div key={i} className="rounded-xl border border-slate-200 bg-white p-4 space-y-2">
                <div className="text-xs font-semibold text-amber-800">Miskonsepsi: “{m.mitos}”</div>
                <p className="text-xs leading-relaxed text-slate-700">{m.pelurusan}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Model & Batas Kebenaran */}
        <div className="space-y-3">
          <h3 className="text-base font-bold text-slate-900">
            4. Model / Representasi Ilmiah &amp; Batas Kebenarannya
          </h3>
          <div className="grid gap-3 md:grid-cols-3">
            {langkah0.modelDanBatas.map((mb) => (
              <div key={mb.model} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-sm font-bold text-slate-900">{mb.model}</div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{mb.batas}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Checklist Kualitas */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-8 space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Keluaran 3: Checklist Kualitas MPI</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {qualityChecklist.map((c, idx) => (
            <div key={idx} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
              <span className="text-sm leading-relaxed text-slate-800">{c.item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Panduan Singkat Guru */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-8 space-y-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Keluaran 4: Panduan Singkat Guru ({MPI_CONFIG.school})
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Alokasi total: {MPI_CONFIG.duration}. File HTML mandiri dapat dibagikan langsung ke HP siswa melalui WhatsApp/LMS tanpa koneksi internet.
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-base font-bold text-slate-900">Urutan Kegiatan di Kelas</h3>
          <div className="space-y-2.5">
            {teacherGuide.urutanKegiatan.map((u) => (
              <div key={u.sesi} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-xs font-bold text-teal-800">{u.sesi}</div>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">{u.langkah}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2.5">
            <h3 className="text-base font-bold text-slate-900">Pertanyaan Pemantik Lisan</h3>
            <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
              {teacherGuide.pemantikLisan.map((p, idx) => (
                <li key={idx} className="leading-relaxed">
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-base font-bold text-slate-900">Cara Menilai (Diagnostik, Formatif, Proyek)</h3>
            <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
              {teacherGuide.caraMenilai.map((n, idx) => (
                <li key={idx} className="leading-relaxed">
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};
