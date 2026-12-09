import React, { useEffect, useState } from 'react';
import { Download, Copy, Check } from 'lucide-react';
import { MPI_CONFIG } from './data/mpiConfig';
import {
  DEFAULT_STUDENT_STATE,
  InteractiveMPI,
  StudentState,
} from './components/InteractiveMPI';
import { PresentationDeck16x9 } from './components/PresentationDeck16x9';
import { TeacherPlanningView } from './components/TeacherPlanningView';
import { BackgroundMusicControl } from './components/BackgroundMusicControl';
import { buildStandaloneHtml } from './utils/generateStandaloneHtml';

type AppTab = 'mpi' | 'slides' | 'teacher';

const STORAGE_KEY = 'mpi_smpn10_jember_react_state_v1';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('mpi');
  const [copiedHtml, setCopiedHtml] = useState(false);

  const [studentState, setStudentState] = useState<StudentState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_STUDENT_STATE, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_STUDENT_STATE;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(studentState));
    } catch {
      // Ignore storage errors
    }
  }, [studentState]);

  const handleResetStudentState = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setStudentState(DEFAULT_STUDENT_STATE);
  };

  const handleDownloadStandaloneHtml = () => {
    const htmlContent = buildStandaloneHtml();
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'mpi-pewarisan-sifat-bioteknologi-smpn10-jember.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopyHtml = async () => {
    try {
      const htmlContent = buildStandaloneHtml();
      await navigator.clipboard.writeText(htmlContent);
      setCopiedHtml(true);
      setTimeout(() => setCopiedHtml(false), 2500);
    } catch {
      // Fallback to download if clipboard blocked
      handleDownloadStandaloneHtml();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Three-Zone Top Bar */}
      <header className="border-b border-slate-200 bg-white md:sticky md:top-0 md:z-30 md:bg-white/95 md:backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:flex-nowrap sm:gap-8 sm:px-6 sm:py-3.5">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('mpi');
            }}
            className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            SMPN 10 Jember
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav aria-label="Navigasi Utama" className="order-3 flex w-full items-center gap-5 border-t border-slate-100 pt-2 sm:order-2 sm:w-auto sm:border-t-0 sm:pt-0 sm:gap-7 text-xs sm:text-sm font-medium">
            <button
              type="button"
              onClick={() => setActiveTab('mpi')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                activeTab === 'mpi'
                  ? 'border-teal-700 text-slate-900 font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              MPI Siswa
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('slides')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                activeTab === 'slides'
                  ? 'border-teal-700 text-slate-900 font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Slide 16:9
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('teacher')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                activeTab === 'teacher'
                  ? 'border-teal-700 text-slate-900 font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Rencana &amp; Guru
            </button>
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="order-2 sm:order-3 shrink-0">
            <button
              type="button"
              onClick={handleDownloadStandaloneHtml}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              Unduh HTML
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="top" className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8 space-y-6">
        {/* Clean Editorial Intro */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-slate-200 pb-5">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>{MPI_CONFIG.subject}</span>
              <span aria-hidden="true">·</span>
              <span>{MPI_CONFIG.duration}</span>
              <span aria-hidden="true">·</span>
              <span>Konteks: {MPI_CONFIG.localContext}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
              Media Pembelajaran Interaktif: {MPI_CONFIG.topic}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto shrink-0">
            <BackgroundMusicControl />
            <button
              type="button"
              onClick={handleCopyHtml}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0"
            >
              {copiedHtml ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-700" />
                  Kode HTML Tersalin
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Salin Kode HTML Mandiri
                </>
              )}
            </button>
          </div>
        </div>

        {/* Active View */}
        {activeTab === 'mpi' && (
          <InteractiveMPI
            state={studentState}
            onChangeState={setStudentState}
            onResetState={handleResetStudentState}
          />
        )}
        {activeTab === 'slides' && <PresentationDeck16x9 />}
        {activeTab === 'teacher' && <TeacherPlanningView />}
      </main>

      {/* Clean Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span>
            {MPI_CONFIG.school} · {MPI_CONFIG.referenceNote}
          </span>
          <span>
            Dipandu oleh {MPI_CONFIG.mascots.dokter.name} &amp; {MPI_CONFIG.mascots.ahli_gizi.name}
          </span>
        </div>
      </footer>
    </div>
  );
}
