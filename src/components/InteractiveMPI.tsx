import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import {
  CheckCircle2,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Download,
  RotateCcw,
} from 'lucide-react';
import { MPI_CONFIG } from '../data/mpiConfig';
import {
  FermentationVisual,
  GeneticHierarchyDiagram,
  MascotHint,
} from './ScientificVisuals';
import { MendelSimulator } from './MendelSimulator';

export interface StudentState {
  studentName: string;
  studentClass: string;
  predictionChoice: string;
  predictionReason: string;
  quizAnswers: Record<string, string>;
  reflectionChanged: string;
  reflectionDaily: string;
  projectProduct: string;
  projectMicrobe: string;
  projectSteps: string;
  projectNutrition: string;
}

export const DEFAULT_STUDENT_STATE: StudentState = {
  studentName: '',
  studentClass: '9A',
  predictionChoice: '',
  predictionReason: '',
  quizAnswers: {},
  reflectionChanged: '',
  reflectionDaily: '',
  projectProduct: 'Tempe Edamame & Kedelai Lokal Jember',
  projectMicrobe: 'Kapang Rhizopus oligosporus',
  projectSteps: '',
  projectNutrition: '',
};

const HIERARCHY_DETAILS = [
  {
    title: '1. Sel',
    desc: 'Semua bagian tubuh tanaman kedelai atau manusia tersusun atas sel. Di dalam sel berlangsung aktivitas kehidupan.',
  },
  {
    title: '2. Nukleus (Inti Sel)',
    desc: 'Pusat kendali sel yang menyimpan seluruh materi genetik. Pembelahan dan pewarisan sifat berpusat di sini, bukan di aliran darah.',
  },
  {
    title: '3. Kromosom',
    desc: 'Kumpulan DNA yang memadat dan terlilit protein histon agar mudah dibagi rata saat sel membelah. Manusia memiliki 46 kromosom (23 pasang).',
  },
  {
    title: '4. Molekul DNA',
    desc: 'Untai ganda panjang berbentuk heliks yang menyimpan informasi genetik dalam urutan basa kimia.',
  },
  {
    title: '5. Gen & Alel',
    desc: 'Segmen spesifik pada DNA yang menentukan satu sifat (mis. bentuk biji). Versi alternatif gen disebut alel (B untuk bulat, b untuk kisut).',
  },
];

export const InteractiveMPI: React.FC<{
  state: StudentState;
  onChangeState: (updater: (prev: StudentState) => StudentState) => void;
  onResetState: () => void;
}> = ({ state, onChangeState, onResetState }) => {
  const [babak, setBabak] = useState<number>(1);
  const [exploreTab, setExploreTab] = useState<'genetik' | 'mendel' | 'biotek'>('genetik');
  const [conceptIdx, setConceptIdx] = useState<number>(0);

  // Interactive exploration local states
  const [hierarchyLevel, setHierarchyLevel] = useState<number>(0);
  const [microbe, setMicrobe] = useState<'rhizopus' | 'saccharomyces' | 'lactobacillus'>('rhizopus');
  const [tempC, setTempC] = useState<number>(32);
  const [hours, setHours] = useState<number>(30);
  const [oxygenOpen, setOxygenOpen] = useState<boolean>(true);
  const [biotechCompare, setBiotechCompare] = useState<'konvensional' | 'modern'>('konvensional');

  const scoreCount = MPI_CONFIG.quizQuestions.reduce((acc, q) => {
    return acc + (state.quizAnswers[q.id] === q.correctId ? 1 : 0);
  }, 0);
  const totalQuestions = MPI_CONFIG.quizQuestions.length;
  const scorePercent = Math.round((scoreCount / totalQuestions) * 100);

  const handleDownloadPDF = () => {
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const today = new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    let y = 18;
    const addWrapped = (text: string, size = 10, bold = false) => {
      doc.setFont('helvetica', bold ? 'bold' : 'normal');
      doc.setFontSize(size);
      const lines = doc.splitTextToSize(text, 174);
      if (y + lines.length * 5 > 278) {
        doc.addPage();
        y = 18;
      }
      doc.text(lines, 18, y);
      y += lines.length * 4.8 + 2;
    };

    addWrapped('LAPORAN BELAJAR INTERAKTIF — IPA KELAS 9 (FASE D)', 14, true);
    addWrapped(`${MPI_CONFIG.school} · Topik: ${MPI_CONFIG.topic}`, 10, false);
    y += 2;
    doc.line(18, y, 192, y);
    y += 6;

    addWrapped(`Nama Siswa : ${state.studentName.trim() || '(Belum diisi)'}`, 10, true);
    addWrapped(`Kelas      : ${state.studentClass}   |   Tanggal: ${today}`, 10, false);
    addWrapped(`Skor Kuis  : ${scoreCount}/${totalQuestions} (${scorePercent}%)`, 10, true);
    y += 3;

    addWrapped('1. BABAK PEMANTIK (PREDIKSI AWAL)', 11, true);
    const chosenOpt = MPI_CONFIG.pemantik.options.find((o) => o.id === state.predictionChoice);
    addWrapped(`Pilihan Prediksi: ${chosenOpt ? `${chosenOpt.id}. ${chosenOpt.label}` : 'Belum memilih'}`);
    addWrapped(`Alasan Awal: ${state.predictionReason.trim() || '-'}`);
    y += 2;

    addWrapped('2. BABAK PENERAPAN (JAWABAN & PENALARAN)', 11, true);
    MPI_CONFIG.quizQuestions.forEach((q, idx) => {
      const ans = state.quizAnswers[q.id];
      const optObj = q.options.find((o) => o.id === ans);
      const status = ans ? (ans === q.correctId ? 'BENAR' : 'BELUM TEPAT') : 'BELUM DIJAWAB';
      addWrapped(`Soal ${idx + 1} (${q.meetingLabel}) — Status: ${status}`, 10, true);
      addWrapped(`Jawaban Siswa: ${optObj ? `${optObj.id.toUpperCase()}. ${optObj.text}` : '-'}`);
    });
    y += 2;

    addWrapped('3. BABAK REFLEKSI & RANCANGAN PROYEK PANGAN LOKAL', 11, true);
    addWrapped(`Perbandingan Prediksi Awal vs Akhir: ${state.reflectionChanged.trim() || '-'}`);
    addWrapped(`Keterkaitan Kehidupan Sehari-hari: ${state.reflectionDaily.trim() || '-'}`);
    addWrapped(`Nama Produk Proyek: ${state.projectProduct.trim() || '-'}`);
    addWrapped(`Mikroorganisme Pilihan: ${state.projectMicrobe.trim() || '-'}`);
    addWrapped(`Langkah Kontrol Variabel: ${state.projectSteps.trim() || '-'}`);
    addWrapped(`Manfaat Gizi & Ketahanan Pangan: ${state.projectNutrition.trim() || '-'}`);

    const safeName = (state.studentName.trim() || 'siswa').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    doc.save(`laporan-mpi-ipa-${safeName}.pdf`);
  };

  const steps = [
    { num: 1, title: 'Pemantik' },
    { num: 2, title: 'Eksplorasi' },
    { num: 3, title: 'Konsep' },
    { num: 4, title: 'Penerapan' },
    { num: 5, title: 'Refleksi & Proyek' },
  ];

  const activeConcept = MPI_CONFIG.conceptScreens[conceptIdx];

  return (
    <div className="space-y-6">
      {/* Student Identity & Progress Bar */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="grid gap-3 sm:grid-cols-2 lg:flex lg:items-center lg:gap-4">
            <div>
              <label htmlFor="student-name" className="block text-xs font-medium text-slate-600">
                Nama Lengkap Siswa
              </label>
              <input
                id="student-name"
                type="text"
                value={state.studentName}
                onChange={(e) =>
                  onChangeState((prev) => ({ ...prev, studentName: e.target.value }))
                }
                placeholder="Contoh: Bima Pratama"
                className="mt-1 w-full sm:w-56 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="student-class" className="block text-xs font-medium text-slate-600">
                Kelas ({MPI_CONFIG.school})
              </label>
              <select
                id="student-class"
                value={state.studentClass}
                onChange={(e) =>
                  onChangeState((prev) => ({ ...prev, studentClass: e.target.value }))
                }
                className="mt-1 w-full sm:w-28 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
              >
                {['9A', '9B', '9C', '9D', '9E', '9F', '9G', '9H'].map((cls) => (
                  <option key={cls} value={cls}>
                    {cls}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="text-xs text-slate-500 font-mono tabular-nums">
              Skor Penerapan: <span className="font-bold text-slate-900">{scoreCount}/{totalQuestions}</span>
            </div>
            <button
              type="button"
              onClick={handleDownloadPDF}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              Unduh PDF
            </button>
            <button
              type="button"
              onClick={onResetState}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
              title="Hapus isian siswa dan mulai ulang"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Isian
            </button>
          </div>
        </div>

        {/* 5 Babak Stepper */}
        <nav aria-label="Tahapan Belajar 5 Babak" className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-5">
          {steps.map((s) => {
            const active = babak === s.num;
            return (
              <button
                key={s.num}
                type="button"
                onClick={() => setBabak(s.num)}
                className={`rounded-lg border px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                  active
                    ? 'border-teal-700 bg-teal-50 text-teal-950'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <div className="text-xs font-mono text-slate-500">Babak {s.num}</div>
                <div className="text-sm font-semibold whitespace-nowrap truncate">{s.title}</div>
              </button>
            );
          })}
        </nav>
      </section>

      {/* BABAK 1: PEMANTIK */}
      {babak === 1 && (
        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-8 space-y-6">
          <div className="space-y-2 max-w-3xl">
            <div className="text-xs text-slate-500">
              Babak 1 · Fenomena Nyata Lokal · {MPI_CONFIG.localContext}
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 text-balance">
              {MPI_CONFIG.pemantik.phenomenonTitle}
            </h2>
            <p className="text-base leading-relaxed text-slate-700">
              {MPI_CONFIG.pemantik.phenomenonText}
            </p>
          </div>

          <MascotHint
            role="ahli_gizi"
            name={MPI_CONFIG.mascots.ahli_gizi.name}
            title={MPI_CONFIG.mascots.ahli_gizi.role}
            message="Jangan takut salah saat menebak! Prediksi awalmu akan kita uji di laboratorium interaktif pada Babak 2."
          />

          <div className="space-y-3">
            <h3 className="text-base font-bold text-slate-900">
              {MPI_CONFIG.pemantik.question}
            </h3>
            <div className="grid gap-3">
              {MPI_CONFIG.pemantik.options.map((opt) => {
                const selected = state.predictionChoice === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      onChangeState((prev) => ({ ...prev, predictionChoice: opt.id }))
                    }
                    className={`rounded-xl border p-4 text-left transition-colors ${
                      selected
                        ? 'border-teal-700 bg-teal-50 text-slate-900'
                        : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold ${
                          selected
                            ? 'bg-teal-700 text-white'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {opt.id}
                      </span>
                      <span className="text-sm font-medium leading-relaxed">{opt.label}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="prediction-reason" className="block text-sm font-semibold text-slate-900">
              Tuliskan alasan singkat dugaan awalmu:
            </label>
            <textarea
              id="prediction-reason"
              rows={3}
              value={state.predictionReason}
              onChange={(e) =>
                onChangeState((prev) => ({ ...prev, predictionReason: e.target.value }))
              }
              placeholder="Contoh: Menurut saya sifat kisut tidak hilang, hanya kalah oleh sifat bulat..."
              className="mt-2 w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:outline-none"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => setBabak(2)}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
            >
              Uji Prediksi di Babak Eksplorasi
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      )}

      {/* BABAK 2: EKSPLORASI */}
      {babak === 2 && (
        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-8 space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-slate-200 pb-5">
            <div>
              <div className="text-xs text-slate-500">
                Babak 2 · Eksplorasi Interaktif (Pertemuan 1–4)
              </div>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
                Laboratorium Genetika &amp; Bioteknologi
              </h2>
            </div>

            <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-slate-100 p-1 gap-1">
              <button
                type="button"
                onClick={() => setExploreTab('genetik')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  exploreTab === 'genetik'
                    ? 'bg-white text-teal-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                1. Materi Genetik (P1)
              </button>
              <button
                type="button"
                onClick={() => setExploreTab('mendel')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  exploreTab === 'mendel'
                    ? 'bg-white text-teal-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                2. Persilangan Mendel (P2–P3)
              </button>
              <button
                type="button"
                onClick={() => setExploreTab('biotek')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  exploreTab === 'biotek'
                    ? 'bg-white text-teal-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                3. Lab Bioteknologi (P4)
              </button>
            </div>
          </div>

          {exploreTab === 'genetik' && (
            <div className="space-y-5">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-slate-700">
                  Klik struktur pada diagram atau geser tingkat pembesaran untuk melihat hubungan Sel, Nukleus, Kromosom, DNA, dan Gen.
                </p>
                <div className="flex items-center gap-3 shrink-0">
                  <label htmlFor="zoom-range" className="text-xs font-semibold text-slate-700 whitespace-nowrap">
                    Level Zoom: {hierarchyLevel + 1}/5
                  </label>
                  <input
                    id="zoom-range"
                    type="range"
                    min={0}
                    max={4}
                    value={hierarchyLevel}
                    onChange={(e) => setHierarchyLevel(Number(e.target.value))}
                    className="w-32 accent-teal-700"
                  />
                </div>
              </div>

              <GeneticHierarchyDiagram
                level={hierarchyLevel}
                onSelectLevel={setHierarchyLevel}
              />

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-sm font-bold text-slate-900">
                  {HIERARCHY_DETAILS[hierarchyLevel].title}
                </div>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">
                  {HIERARCHY_DETAILS[hierarchyLevel].desc}
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  Batas model: Gambar ini menyederhanakan struktur 3D; bentuk kromosom menyerupai huruf X hanya tampak jelas saat sel membelah.
                </p>
              </div>
            </div>
          )}

          {exploreTab === 'mendel' && <MendelSimulator />}

          {exploreTab === 'biotek' && (
            <div className="space-y-6">
              <div className="grid gap-6 lg:grid-cols-12">
                {/* Controls */}
                <div className="space-y-4 lg:col-span-5">
                  <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-4">
                    <div>
                      <label htmlFor="microbe-select" className="block text-xs font-semibold text-slate-700">
                        Pilih Mikroorganisme &amp; Pangan Lokal
                      </label>
                      <select
                        id="microbe-select"
                        value={microbe}
                        onChange={(e) =>
                          setMicrobe(e.target.value as 'rhizopus' | 'saccharomyces' | 'lactobacillus')
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                      >
                        <option value="rhizopus">Tempe Kedelai (Kapang Rhizopus oligosporus)</option>
                        <option value="saccharomyces">Tape Singkong (Ragi Saccharomyces cerevisiae)</option>
                        <option value="lactobacillus">Yoghurt (Bakteri Lactobacillus bulgaricus)</option>
                      </select>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-medium text-slate-700">
                        <label htmlFor="temp-slider">Suhu Inkubasi</label>
                        <span className="font-mono font-bold tabular-nums text-slate-900">{tempC} °C</span>
                      </div>
                      <input
                        id="temp-slider"
                        type="range"
                        min={15}
                        max={55}
                        step={1}
                        value={tempC}
                        onChange={(e) => setTempC(Number(e.target.value))}
                        className="mt-1.5 w-full accent-teal-700"
                      />
                      <div className="flex justify-between text-xs text-slate-500 font-mono">
                        <span>15 °C</span>
                        <span>32 °C</span>
                        <span>55 °C</span>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-medium text-slate-700">
                        <label htmlFor="hours-slider">Lama Inkubasi</label>
                        <span className="font-mono font-bold tabular-nums text-slate-900">{hours} jam</span>
                      </div>
                      <input
                        id="hours-slider"
                        type="range"
                        min={6}
                        max={48}
                        step={2}
                        value={hours}
                        onChange={(e) => setHours(Number(e.target.value))}
                        className="mt-1.5 w-full accent-teal-700"
                      />
                      <div className="flex justify-between text-xs text-slate-500 font-mono">
                        <span>6 jam</span>
                        <span>24 jam</span>
                        <span>48 jam</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                      <span className="text-xs font-medium text-slate-700">Lubang Udara (Oksigen)</span>
                      <button
                        type="button"
                        onClick={() => setOxygenOpen((v) => !v)}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                          oxygenOpen
                            ? 'border-teal-700 bg-teal-50 text-teal-900'
                            : 'border-slate-300 bg-slate-100 text-slate-700'
                        }`}
                      >
                        {oxygenOpen ? 'Berpori (Ada Oksigen)' : 'Kedap Udara'}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Live Visual & Comparison */}
                <div className="space-y-4 lg:col-span-7">
                  <FermentationVisual
                    microbe={microbe}
                    tempC={tempC}
                    hours={hours}
                    oxygenOpen={oxygenOpen}
                  />

                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-700">
                        Bandingkan Prinsip Bioteknologi:
                      </span>
                      <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5">
                        <button
                          type="button"
                          onClick={() => setBiotechCompare('konvensional')}
                          className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                            biotechCompare === 'konvensional'
                              ? 'bg-teal-700 text-white'
                              : 'text-slate-600'
                          }`}
                        >
                          Konvensional
                        </button>
                        <button
                          type="button"
                          onClick={() => setBiotechCompare('modern')}
                          className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                            biotechCompare === 'modern'
                              ? 'bg-sky-700 text-white'
                              : 'text-slate-600'
                          }`}
                        >
                          Modern
                        </button>
                      </div>
                    </div>
                    {biotechCompare === 'konvensional' ? (
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">
                        <strong>Konvensional:</strong> Memanfaatkan mikroorganisme utuh melalui fermentasi tanpa mengubah DNA-nya secara langsung. Contoh: tempe (*Rhizopus*), tape (*Saccharomyces*), yoghurt (*Lactobacillus*), dan kecap.
                      </p>
                    ) : (
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">
                        <strong>Modern:</strong> Memanipulasi materi genetik atau sel secara langsung (rekayasa genetika/DNA rekombinan &amp; kultur jaringan). Contoh: bakteri *E. coli* disisipi gen insulin manusia untuk pengobatan diabetes, serta bibit tanaman tahan hama.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setBabak(1)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <ChevronLeft className="h-4 w-4" />
              Kembali ke Pemantik
            </button>
            <button
              type="button"
              onClick={() => setBabak(3)}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
            >
              Lanjut ke Penjelasan Konsep
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      )}

      {/* BABAK 3: PENJELASAN KONSEP */}
      {babak === 3 && (
        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <div className="text-xs text-slate-500">
                Babak 3 · {activeConcept.meetingLabel}
              </div>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
                {activeConcept.title}
              </h2>
            </div>

            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1 gap-1">
              {MPI_CONFIG.conceptScreens.map((screen, idx) => (
                <button
                  key={screen.id}
                  type="button"
                  onClick={() => setConceptIdx(idx)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    conceptIdx === idx
                      ? 'bg-white text-teal-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Layar {idx + 1}
                </button>
              ))}
            </div>
          </div>

          <p className="text-base leading-relaxed text-slate-800 max-w-3xl">
            {activeConcept.coreIdea}
          </p>

          {/* Istilah Kunci */}
          <div className="grid gap-4 md:grid-cols-3">
            {activeConcept.terms.map((t) => (
              <div key={t.term} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-sm font-bold text-slate-900">{t.term}</div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{t.meaning}</p>
              </div>
            ))}
          </div>

          {/* Pelurusan Miskonsepsi */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
              <div className="text-xs font-bold text-amber-900">Dugaan Keliru yang Sering Muncul</div>
              <p className="mt-1.5 text-sm leading-relaxed text-amber-950">
                “{activeConcept.misconceptionMyth}”
              </p>
            </div>
            <div className="rounded-xl border border-teal-200 bg-teal-50 p-4">
              <div className="text-xs font-bold text-teal-900">Fakta Ilmiah yang Benar</div>
              <p className="mt-1.5 text-sm leading-relaxed text-teal-950">
                {activeConcept.misconceptionTruth}
              </p>
            </div>
          </div>

          <MascotHint
            role={activeConcept.mascotSpeaker}
            name={
              activeConcept.mascotSpeaker === 'dokter'
                ? MPI_CONFIG.mascots.dokter.name
                : MPI_CONFIG.mascots.ahli_gizi.name
            }
            title={
              activeConcept.mascotSpeaker === 'dokter'
                ? MPI_CONFIG.mascots.dokter.role
                : MPI_CONFIG.mascots.ahli_gizi.role
            }
            message={activeConcept.mascotNote}
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => (conceptIdx > 0 ? setConceptIdx(conceptIdx - 1) : setBabak(2))}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <ChevronLeft className="h-4 w-4" />
              {conceptIdx > 0 ? 'Layar Sebelumnya' : 'Kembali ke Eksplorasi'}
            </button>
            <button
              type="button"
              onClick={() =>
                conceptIdx < MPI_CONFIG.conceptScreens.length - 1
                  ? setConceptIdx(conceptIdx + 1)
                  : setBabak(4)
              }
              className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
            >
              {conceptIdx < MPI_CONFIG.conceptScreens.length - 1
                ? 'Layar Konsep Berikutnya'
                : 'Uji Pemahaman di Babak Penerapan'}
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      )}

      {/* BABAK 4: PENERAPAN */}
      {babak === 4 && (
        <section className="space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs text-slate-500">Babak 4 · Tantangan Kontekstual (Pertemuan 1–5)</div>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
                  Terapkan Konsep pada Kasus Nyata
                </h2>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-mono font-bold tabular-nums text-slate-900">
                Skor: {scoreCount}/{totalQuestions} ({scorePercent}%)
              </div>
            </div>
          </div>

          <div className="space-y-5">
            {MPI_CONFIG.quizQuestions.map((q, qIdx) => {
              const selected = state.quizAnswers[q.id];
              const isCorrect = selected === q.correctId;
              return (
                <article key={q.id} className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
                  <div className="text-xs text-slate-500">
                    Tantangan {qIdx + 1} · {q.meetingLabel} · {q.contextTitle}
                  </div>
                  <h3 className="text-base font-bold leading-relaxed text-slate-900">{q.question}</h3>

                  <div className="grid gap-2.5">
                    {q.options.map((opt) => {
                      const active = selected === opt.id;
                      const showRight = active && isCorrect;
                      const showWrong = active && !isCorrect;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            onChangeState((prev) => ({
                              ...prev,
                              quizAnswers: { ...prev.quizAnswers, [q.id]: opt.id },
                            }))
                          }
                          className={`rounded-xl border p-3.5 text-left text-sm transition-colors ${
                            showRight
                              ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
                              : showWrong
                              ? 'border-rose-600 bg-rose-50 text-rose-950'
                              : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <span className="font-mono font-bold uppercase text-slate-600">
                              {opt.id}.
                            </span>
                            <span className="leading-relaxed">{opt.text}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {selected && (
                    <div
                      className={`flex items-start gap-3 rounded-xl border p-4 text-sm leading-relaxed ${
                        isCorrect
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                          : 'border-rose-200 bg-rose-50 text-rose-950'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                      ) : (
                        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-700" />
                      )}
                      <div>
                        <div className="font-bold">
                          {isCorrect ? 'Tepat — Penalaran Sesuai' : 'Belum Tepat — Periksa Alasannya'}
                        </div>
                        <p className="mt-1">
                          {isCorrect ? q.feedbackCorrect : q.feedbackWrong}
                        </p>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
            <button
              type="button"
              onClick={() => setBabak(3)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <ChevronLeft className="h-4 w-4" />
              Kembali ke Konsep
            </button>
            <button
              type="button"
              onClick={() => setBabak(5)}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
            >
              Lanjut ke Refleksi &amp; Rancangan Proyek (P5)
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      )}

      {/* BABAK 5: REFLEKSI & PROYEK KETAHANAN PANGAN */}
      {babak === 5 && (
        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-8 space-y-6">
          <div>
            <div className="text-xs text-slate-500">
              Babak 5 · Refleksi Pemahaman &amp; Proyek Pertemuan 5
            </div>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
              Bandingkan Prediksi Awal &amp; Rancang Proyek Pangan Lokal
            </h2>
          </div>

          {/* Comparison card */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
            <div className="text-xs font-semibold text-slate-500">Catatan Prediksi Awalmu di Babak 1</div>
            <p className="text-sm text-slate-800">
              <strong>Pilihan:</strong>{' '}
              {MPI_CONFIG.pemantik.options.find((o) => o.id === state.predictionChoice)?.label ||
                'Kamu belum memilih prediksi di Babak 1.'}
            </p>
            {state.predictionReason && (
              <p className="text-sm text-slate-700">
                <strong>Alasan awal:</strong> {state.predictionReason}
              </p>
            )}
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label htmlFor="ref-changed" className="block text-sm font-semibold text-slate-900">
                1. Apakah dugaanmu berubah setelah belajar? Mengapa?
              </label>
              <textarea
                id="ref-changed"
                rows={3}
                value={state.reflectionChanged}
                onChange={(e) =>
                  onChangeState((prev) => ({ ...prev, reflectionChanged: e.target.value }))
                }
                placeholder="Jelaskan perubahan pemahamanmu tentang gen/Mendel dan bioteknologi..."
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="ref-daily" className="block text-sm font-semibold text-slate-900">
                2. Bagaimana pengetahuan ini membantumu memilih atau mengolah pangan bergizi di rumah?
              </label>
              <textarea
                id="ref-daily"
                rows={3}
                value={state.reflectionDaily}
                onChange={(e) =>
                  onChangeState((prev) => ({ ...prev, reflectionDaily: e.target.value }))
                }
                placeholder="Contoh: Memahami pentingnya kebersihan, suhu, dan lubang udara saat membuat tempe..."
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
              />
            </div>
          </div>

          {/* Pertemuan 5 Project Canvas */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Kanvas Rancangan Proyek Bioteknologi Konvensional (Pertemuan 5)
              </h3>
              <p className="text-sm text-slate-600">
                Rancang solusi alternatif ketahanan pangan berbasis bahan lokal Jember untuk dipresentasikan di kelas.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="proj-product" className="block text-xs font-semibold text-slate-700">
                  Nama Produk &amp; Bahan Lokal Utama
                </label>
                <input
                  id="proj-product"
                  type="text"
                  value={state.projectProduct}
                  onChange={(e) =>
                    onChangeState((prev) => ({ ...prev, projectProduct: e.target.value }))
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="proj-microbe" className="block text-xs font-semibold text-slate-700">
                  Mikroorganisme yang Digunakan
                </label>
                <input
                  id="proj-microbe"
                  type="text"
                  value={state.projectMicrobe}
                  onChange={(e) =>
                    onChangeState((prev) => ({ ...prev, projectMicrobe: e.target.value }))
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="proj-steps" className="block text-xs font-semibold text-slate-700">
                  Rencana Kontrol Suhu, Waktu &amp; Kebersihan
                </label>
                <textarea
                  id="proj-steps"
                  rows={3}
                  value={state.projectSteps}
                  onChange={(e) =>
                    onChangeState((prev) => ({ ...prev, projectSteps: e.target.value }))
                  }
                  placeholder="Misal: suhu ruang 30–34 °C selama 36 jam, plastik dilubangi merata..."
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-2.5 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="proj-nutrition" className="block text-xs font-semibold text-slate-700">
                  Manfaat Gizi &amp; Dampak Ketahanan Pangan
                </label>
                <textarea
                  id="proj-nutrition"
                  rows={3}
                  value={state.projectNutrition}
                  onChange={(e) =>
                    onChangeState((prev) => ({ ...prev, projectNutrition: e.target.value }))
                  }
                  placeholder="Misal: protein nabati mudah cerna, memanfaatkan hasil panen kedelai/singkong lokal..."
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-2.5 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <MascotHint
            role="ahli_gizi"
            name={MPI_CONFIG.mascots.ahli_gizi.name}
            title={MPI_CONFIG.mascots.ahli_gizi.role}
            message="Setelah mengisi refleksi dan rancangan proyek, klik Unduh PDF di bawah ini untuk dikumpulkan kepada guru IPA SMP Negeri 10 Jember."
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setBabak(4)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <ChevronLeft className="h-4 w-4" />
              Kembali ke Penerapan
            </button>
            <button
              type="button"
              onClick={handleDownloadPDF}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
            >
              <Download className="h-4 w-4" />
              Unduh Laporan Lengkap (PDF)
            </button>
          </div>
        </section>
      )}
    </div>
  );
};
