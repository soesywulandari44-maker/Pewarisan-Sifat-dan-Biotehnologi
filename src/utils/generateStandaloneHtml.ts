import { MPI_CONFIG } from '../data/mpiConfig';

export function buildStandaloneHtml(): string {
  const configObject = {
    sekolah: MPI_CONFIG.school,
    mapel: MPI_CONFIG.subject,
    topik: MPI_CONFIG.topic,
    konteksLokal: MPI_CONFIG.localContext,
    durasi: MPI_CONFIG.duration,
    storageKey: 'mpi_smpn10_jember_ipa9_v1',
    kelasOptions: ['9A', '9B', '9C', '9D', '9E', '9F', '9G', '9H'],
    pemantik: MPI_CONFIG.pemantik,
    konsepScreens: MPI_CONFIG.conceptScreens,
    soalPenerapan: MPI_CONFIG.quizQuestions,
    hierarkiGenetik: [
      { judul: '1. Sel', ket: 'Unit struktural dan fungsional terkecil penyusun tubuh makhluk hidup.' },
      { judul: '2. Nukleus (Inti Sel)', ket: 'Pusat kendali sel tempat materi genetik disimpan — sifat tidak dibawa oleh aliran darah.' },
      { judul: '3. Kromosom', ket: 'Kemasan DNA padat bersama protein histon yang tampak saat sel membelah.' },
      { judul: '4. Molekul DNA', ket: 'Untai ganda heliks penyimpan kode informasi genetik.' },
      { judul: '5. Gen & Alel', ket: 'Segmen DNA penentu sifat (mis. B = bulat, b = kisut).' },
    ],
  };

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>MPI ${MPI_CONFIG.topic} — ${MPI_CONFIG.school}</title>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"><\/script>
  <style>
    :root {
      --bg: #f8fafc;
      --surface: #ffffff;
      --surface-alt: #f1f5f9;
      --border: #cbd5e1;
      --text: #0f172a;
      --muted: #475569;
      --primary: #0f766e;
      --primary-hover: #115e59;
      --primary-soft: #f0fdfa;
      --accent-sky: #0369a1;
      --warn-bg: #fffbeb;
      --warn-border: #fcd34d;
      --warn-text: #92400e;
      --ok-bg: #ecfdf5;
      --ok-border: #6ee7b7;
      --ok-text: #065f46;
      --err-bg: #fef2f2;
      --err-border: #fca5a5;
      --err-text: #991b1b;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.6;
    }
    @media (prefers-reduced-motion: reduce) {
      * { transition: none !important; animation: none !important; }
    }
    .container { max-width: 1040px; margin: 0 auto; padding: 16px; }
    header {
      background: var(--surface);
      border-bottom: 1px solid var(--border);
      padding: 14px 16px;
    }
    .header-inner {
      max-width: 1040px;
      margin: 0 auto;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .brand { font-weight: 800; font-size: 1.05rem; color: var(--text); }
    .meta-line { font-size: 0.82rem; color: var(--muted); }
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 16px;
    }
    .grid-2 { display: grid; gap: 14px; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); }
    .grid-3 { display: grid; gap: 12px; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); }
    .stepper {
      display: grid;
      gap: 8px;
      grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
      margin-top: 14px;
    }
    button {
      font-family: inherit;
      cursor: pointer;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text);
      padding: 10px 14px;
      font-size: 0.9rem;
      font-weight: 600;
      min-height: 44px;
      transition: background 0.15s ease, border-color 0.15s ease;
    }
    button:hover { background: var(--surface-alt); }
    button:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible {
      outline: 3px solid #0284c7;
      outline-offset: 2px;
    }
    .btn-primary {
      background: var(--primary);
      color: #ffffff;
      border-color: var(--primary);
    }
    .btn-primary:hover { background: var(--primary-hover); }
    .tab-active {
      background: var(--primary-soft);
      border-color: var(--primary);
      color: #134e4a;
    }
    input[type="text"], select, textarea {
      width: 100%;
      padding: 10px 12px;
      border: 1px solid var(--border);
      border-radius: 8px;
      font-family: inherit;
      font-size: 0.92rem;
      background: #fff;
      color: var(--text);
      margin-top: 4px;
    }
    label { font-size: 0.82rem; font-weight: 600; color: var(--muted); display: block; }
    .mascot-box {
      display: flex;
      gap: 12px;
      align-items: flex-start;
      background: var(--surface-alt);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 12px 14px;
      margin: 12px 0;
    }
    .punnett-table {
      width: 100%;
      border-collapse: collapse;
      text-align: center;
      margin-top: 10px;
    }
    .punnett-table th, .punnett-table td {
      border: 1px solid var(--border);
      padding: 8px;
      font-size: 0.88rem;
    }
    .punnett-table th { background: var(--surface-alt); font-family: ui-monospace, monospace; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-variant-numeric: tabular-nums; }
    .feedback {
      border-radius: 10px;
      padding: 12px 14px;
      margin-top: 10px;
      font-size: 0.9rem;
      border: 1px solid;
    }
    .fb-ok { background: var(--ok-bg); border-color: var(--ok-border); color: var(--ok-text); }
    .fb-err { background: var(--err-bg); border-color: var(--err-border); color: var(--err-text); }
    .fb-warn { background: var(--warn-bg); border-color: var(--warn-border); color: var(--warn-text); }
    .hidden { display: none; }
    .nav-row { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px; margin-top: 16px; padding-top: 14px; border-top: 1px solid var(--border); }
  </style>
</head>
<body>
  <header>
    <div class="header-inner">
      <div>
        <div class="brand" id="hdr-title"></div>
        <div class="meta-line" id="hdr-meta"></div>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
        <audio id="bgm-audio" src="/assets/aistudio/Zavyre_-_Don_t_Let_Go__Karaoke__92df653d.mp3" loop preload="auto"></audio>
        <button type="button" id="bgm-btn" onclick="toggleMusic()">Putar Musik</button>
        <span class="mono" id="hdr-score" style="font-size:0.85rem; font-weight:700;">Skor: 0/4</span>
        <button type="button" class="btn-primary" onclick="downloadPDF()">Unduh PDF</button>
        <button type="button" onclick="resetAll()">Reset</button>
      </div>
    </div>
  </header>

  <main class="container">
    <!-- Identitas & Navigasi 5 Babak -->
    <section class="card">
      <div class="grid-2">
        <div>
          <label for="inp-name">Nama Lengkap Siswa</label>
          <input id="inp-name" type="text" placeholder="Ketik namamu..." oninput="updateField('studentName', this.value)" />
        </div>
        <div>
          <label for="inp-class">Kelas</label>
          <select id="inp-class" onchange="updateField('studentClass', this.value)"></select>
        </div>
      </div>
      <nav class="stepper" aria-label="Navigasi Babak">
        <button type="button" id="step-btn-1" onclick="goBabak(1)">1. Pemantik</button>
        <button type="button" id="step-btn-2" onclick="goBabak(2)">2. Eksplorasi</button>
        <button type="button" id="step-btn-3" onclick="goBabak(3)">3. Penjelasan</button>
        <button type="button" id="step-btn-4" onclick="goBabak(4)">4. Penerapan</button>
        <button type="button" id="step-btn-5" onclick="goBabak(5)">5. Refleksi & Proyek</button>
      </nav>
    </section>

    <!-- BABAK 1 -->
    <section id="babak-1" class="card">
      <div class="meta-line">Babak 1 · Fenomena Nyata Lokal</div>
      <h1 id="pemantik-title" style="margin:6px 0 8px; font-size:1.35rem;"></h1>
      <p id="pemantik-text"></p>
      <div class="mascot-box">
        <div style="width:44px; height:44px; border-radius:10px; overflow:hidden; flex-shrink:0; border:1px solid #99f6e4; background:#f0fdfa;">
          <img src="/assets/aistudio/Gemini_Generated_Image_kqvz4dkqvz4dkqvz__1__d992aec2.jfif" alt="Foto Ahli Gizi Pangan Lokal" referrerpolicy="no-referrer" style="width:100%; height:100%; object-fit:cover; object-position:50% 43%; transform:scale(1.5); transform-origin:50% 44%;" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
          <svg width="44" height="44" viewBox="0 0 64 64" aria-hidden="true" style="display:none;">
            <rect width="64" height="64" rx="12" fill="#ccfbf1"/>
            <circle cx="32" cy="27" r="11" fill="#fde6d2" stroke="#0f766e" stroke-width="2"/>
            <path d="M16 60c0-13 7-18 16-18s16 5 16 18H16z" fill="#0f766e"/>
          </svg>
        </div>
        <div>
          <strong>Sari, S.Gz. (Ahli Gizi Pangan Lokal):</strong> Pilih prediksi awalmu dengan jujur sebelum mengujinya di laboratorium interaktif pada Babak 2.
        </div>
      </div>
      <p><strong id="pemantik-question"></strong></p>
      <div id="pemantik-options" style="display:grid; gap:10px; margin-bottom:14px;"></div>
      <label for="inp-pred-reason">Tuliskan alasan dugaan awalmu:</label>
      <textarea id="inp-pred-reason" rows="3" placeholder="Alasan singkat..." oninput="updateField('predictionReason', this.value)"></textarea>
      <div class="nav-row">
        <span></span>
        <button type="button" class="btn-primary" onclick="goBabak(2)">Lanjut ke Eksplorasi →</button>
      </div>
    </section>

    <!-- BABAK 2 -->
    <section id="babak-2" class="card hidden">
      <div class="meta-line">Babak 2 · Laboratorium Interaktif (Pertemuan 1–4)</div>
      <h2 style="margin:6px 0 12px; font-size:1.3rem;">Eksplorasi Sebab-Akibat</h2>
      <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:16px;">
        <button type="button" id="exp-tab-gen" onclick="setExpTab('gen')">1. Materi Genetik (P1)</button>
        <button type="button" id="exp-tab-mendel" onclick="setExpTab('mendel')">2. Persilangan Mendel (P2–P3)</button>
        <button type="button" id="exp-tab-bio" onclick="setExpTab('bio')">3. Lab Fermentasi & Biotek (P4)</button>
      </div>

      <!-- Exp 1: Materi Genetik -->
      <div id="exp-panel-gen">
        <label for="zoom-slider">Geser tingkat pembesaran Sel → Gen (<span id="zoom-val" class="mono">1/5</span>):</label>
        <input id="zoom-slider" type="range" min="0" max="4" value="0" oninput="renderHierarchy(Number(this.value))" style="width:100%; max-width:340px; margin:8px 0;" />
        <div id="hierarchy-svg-wrap"></div>
        <div id="hierarchy-desc" class="feedback" style="background:var(--surface-alt); border-color:var(--border);"></div>
      </div>

      <!-- Exp 2: Mendel -->
      <div id="exp-panel-mendel" class="hidden">
        <div style="display:flex; gap:8px; margin-bottom:12px;">
          <button type="button" id="m-mode-mono" onclick="setMendelMode('mono')">Monohibrid (Mendel I)</button>
          <button type="button" id="m-mode-di" onclick="setMendelMode('di')">Dihibrid (Mendel II)</button>
        </div>
        <div id="mendel-controls" class="grid-2" style="margin-bottom:12px;"></div>
        <div id="mendel-output"></div>
      </div>

      <!-- Exp 3: Bioteknologi -->
      <div id="exp-panel-bio" class="hidden">
        <div class="grid-2">
          <div>
            <label for="bio-microbe">Mikroorganisme & Produk Lokal</label>
            <select id="bio-microbe" onchange="renderBio()">
              <option value="rhizopus">Tempe Kedelai (Rhizopus oligosporus)</option>
              <option value="saccharomyces">Tape Singkong (Saccharomyces cerevisiae)</option>
              <option value="lactobacillus">Yoghurt (Lactobacillus bulgaricus)</option>
            </select>
            <label for="bio-temp" style="margin-top:10px;">Suhu Ruang: <span id="bio-temp-val" class="mono">32 °C</span></label>
            <input id="bio-temp" type="range" min="15" max="55" value="32" oninput="renderBio()" style="width:100%;" />
            <label for="bio-hours" style="margin-top:10px;">Waktu Inkubasi: <span id="bio-hours-val" class="mono">30 jam</span></label>
            <input id="bio-hours" type="range" min="6" max="48" step="2" value="30" oninput="renderBio()" style="width:100%;" />
            <label for="bio-oxy" style="margin-top:10px;">Akses Udara (Oksigen)</label>
            <select id="bio-oxy" onchange="renderBio()">
              <option value="open">Wadah Berpori (Tersedia Oksigen)</option>
              <option value="closed">Wadah Tertutup Rapat (Tanpa Oksigen)</option>
            </select>
          </div>
          <div id="bio-result"></div>
        </div>
      </div>

      <div class="nav-row">
        <button type="button" onclick="goBabak(1)">← Kembali ke Pemantik</button>
        <button type="button" class="btn-primary" onclick="goBabak(3)">Lanjut ke Penjelasan Konsep →</button>
      </div>
    </section>

    <!-- BABAK 3 -->
    <section id="babak-3" class="card hidden">
      <div class="meta-line">Babak 3 · Penjelasan Konsep & Pelurusan Miskonsepsi</div>
      <div id="konsep-container"></div>
      <div class="nav-row">
        <button type="button" onclick="goBabak(2)">← Kembali ke Eksplorasi</button>
        <button type="button" class="btn-primary" onclick="goBabak(4)">Uji Pemahaman di Babak Penerapan →</button>
      </div>
    </section>

    <!-- BABAK 4 -->
    <section id="babak-4" class="card hidden">
      <div class="meta-line">Babak 4 · Tantangan Kontekstual</div>
      <h2 style="margin:6px 0 12px; font-size:1.3rem;">Terapkan Konsep pada Kasus Nyata</h2>
      <div id="quiz-container"></div>
      <div class="nav-row">
        <button type="button" onclick="goBabak(3)">← Kembali ke Penjelasan</button>
        <button type="button" class="btn-primary" onclick="goBabak(5)">Lanjut ke Refleksi & Proyek →</button>
      </div>
    </section>

    <!-- BABAK 5 -->
    <section id="babak-5" class="card hidden">
      <div class="meta-line">Babak 5 · Refleksi & Rancangan Proyek (Pertemuan 5)</div>
      <h2 style="margin:6px 0 12px; font-size:1.3rem;">Refleksi Pemahaman & Proyek Pangan Lokal</h2>
      <div id="pred-summary" class="feedback" style="background:var(--surface-alt); border-color:var(--border); margin-bottom:14px;"></div>
      <div class="grid-2">
        <div>
          <label for="inp-ref-change">1. Apakah dugaanmu berubah setelah belajar? Mengapa?</label>
          <textarea id="inp-ref-change" rows="3" oninput="updateField('reflectionChanged', this.value)"></textarea>
        </div>
        <div>
          <label for="inp-ref-daily">2. Bagaimana penerapan konsep ini di kehidupan sehari-hari?</label>
          <textarea id="inp-ref-daily" rows="3" oninput="updateField('reflectionDaily', this.value)"></textarea>
        </div>
      </div>
      <h3 style="margin:18px 0 8px; font-size:1.05rem;">Kanvas Proyek Bioteknologi Konvensional</h3>
      <div class="grid-2">
        <div>
          <label for="inp-proj-prod">Nama Produk & Bahan Lokal</label>
          <input id="inp-proj-prod" type="text" oninput="updateField('projectProduct', this.value)" />
        </div>
        <div>
          <label for="inp-proj-mic">Mikroorganisme Pilihan</label>
          <input id="inp-proj-mic" type="text" oninput="updateField('projectMicrobe', this.value)" />
        </div>
        <div>
          <label for="inp-proj-step">Langkah Kontrol Suhu, Waktu & Kebersihan</label>
          <textarea id="inp-proj-step" rows="3" oninput="updateField('projectSteps', this.value)"></textarea>
        </div>
        <div>
          <label for="inp-proj-nut">Manfaat Gizi & Ketahanan Pangan</label>
          <textarea id="inp-proj-nut" rows="3" oninput="updateField('projectNutrition', this.value)"></textarea>
        </div>
      </div>
      <div class="nav-row">
        <button type="button" onclick="goBabak(4)">← Kembali ke Penerapan</button>
        <button type="button" class="btn-primary" onclick="downloadPDF()">Unduh Laporan PDF</button>
      </div>
    </section>
  </main>

  <script>
    // =========================================================================
    // KONFIGURASI GURU — Edit teks, soal, kunci, dan parameter di objek ini saja
    // =========================================================================
    const CONFIG = ${JSON.stringify(configObject, null, 2)};

    let state = {
      babak: 1,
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
      projectNutrition: ''
    };

    let mendelMode = 'mono';
    let monoP1 = 'Bb', monoP2 = 'Bb';
    let diP1 = 'BbKk', diP2 = 'BbKk';

    function saveState() {
      try {
        localStorage.setItem(CONFIG.storageKey, JSON.stringify(state));
      } catch (e) {}
    }

    function loadState() {
      try {
        const raw = localStorage.getItem(CONFIG.storageKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          state = Object.assign({}, state, parsed);
        }
      } catch (e) {}
    }

    function updateField(key, val) {
      state[key] = val;
      saveState();
      if (key === 'predictionChoice' || key === 'predictionReason') renderReflectionSummary();
    }

    function resetAll() {
      try { localStorage.removeItem(CONFIG.storageKey); } catch (e) {}
      state = {
        babak: 1, studentName: '', studentClass: '9A',
        predictionChoice: '', predictionReason: '', quizAnswers: {},
        reflectionChanged: '', reflectionDaily: '',
        projectProduct: 'Tempe Edamame & Kedelai Lokal Jember',
        projectMicrobe: 'Kapang Rhizopus oligosporus',
        projectSteps: '', projectNutrition: ''
      };
      initUI();
    }

    function goBabak(n) {
      state.babak = n;
      saveState();
      for (let i = 1; i <= 5; i++) {
        document.getElementById('babak-' + i).classList.toggle('hidden', i !== n);
        document.getElementById('step-btn-' + i).classList.toggle('tab-active', i === n);
      }
      if (n === 5) renderReflectionSummary();
    }

    function getScore() {
      let c = 0;
      CONFIG.soalPenerapan.forEach((q) => {
        if (state.quizAnswers[q.id] === q.correctId) c++;
      });
      return c;
    }

    function updateScoreHeader() {
      document.getElementById('hdr-score').textContent = 'Skor: ' + getScore() + '/' + CONFIG.soalPenerapan.length;
    }

    function renderPemantik() {
      document.getElementById('pemantik-title').textContent = CONFIG.pemantik.phenomenonTitle;
      document.getElementById('pemantik-text').textContent = CONFIG.pemantik.phenomenonText;
      document.getElementById('pemantik-question').textContent = CONFIG.pemantik.question;
      const wrap = document.getElementById('pemantik-options');
      wrap.innerHTML = '';
      CONFIG.pemantik.options.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.style.textAlign = 'left';
        btn.className = state.predictionChoice === opt.id ? 'tab-active' : '';
        btn.textContent = opt.id + '. ' + opt.label;
        btn.onclick = () => {
          state.predictionChoice = opt.id;
          saveState();
          renderPemantik();
        };
        wrap.appendChild(btn);
      });
    }

    function setExpTab(tab) {
      ['gen', 'mendel', 'bio'].forEach((t) => {
        document.getElementById('exp-panel-' + t).classList.toggle('hidden', t !== tab);
        document.getElementById('exp-tab-' + t).classList.toggle('tab-active', t === tab);
      });
    }

    function renderHierarchy(level) {
      document.getElementById('zoom-val').textContent = (level + 1) + '/5';
      const item = CONFIG.hierarkiGenetik[level];
      document.getElementById('hierarchy-desc').innerHTML =
        '<strong>' + item.judul + '</strong><p style="margin:4px 0 0;">' + item.ket + '</p>';
      const colors = ['#0284c7', '#0369a1', '#0f766e', '#0d9488', '#d97706'];
      document.getElementById('hierarchy-svg-wrap').innerHTML =
        '<svg viewBox="0 0 600 130" style="width:100%; border:1px solid #cbd5e1; border-radius:10px; background:#fff;">' +
        '<ellipse cx="70" cy="65" rx="48" ry="50" fill="#e0f2fe" stroke="' + (level === 0 ? colors[0] : '#94a3b8') + '" stroke-width="' + (level === 0 ? 4 : 1.5) + '"/>' +
        '<circle cx="70" cy="65" r="24" fill="#bae6fd" stroke="' + (level === 1 ? colors[1] : '#64748b') + '" stroke-width="' + (level === 1 ? 4 : 1.5) + '"/>' +
        '<text x="70" y="69" text-anchor="middle" font-size="11" font-weight="700">Sel / Inti</text>' +
        '<rect x="160" y="20" width="120" height="90" rx="10" fill="#f8fafc" stroke="' + (level === 2 ? colors[2] : '#cbd5e1') + '" stroke-width="' + (level === 2 ? 4 : 1.5) + '"/>' +
        '<path d="M202 36 L238 94 M238 36 L202 94" stroke="#0f766e" stroke-width="9" stroke-linecap="round"/>' +
        '<text x="220" y="104" text-anchor="middle" font-size="10" font-weight="700">Kromosom</text>' +
        '<rect x="320" y="20" width="250" height="90" rx="10" fill="#f8fafc" stroke="' + (level >= 3 ? colors[level] : '#cbd5e1') + '" stroke-width="' + (level >= 3 ? 4 : 1.5) + '"/>' +
        '<path d="M340 65 Q375 35 410 65 T480 65 T550 65" stroke="#0284c7" stroke-width="3.5" fill="none"/>' +
        '<path d="M340 65 Q375 95 410 65 T480 65 T550 65" stroke="#0f766e" stroke-width="3.5" fill="none"/>' +
        '<rect x="425" y="42" width="75" height="46" rx="6" fill="#fef3c7" fill-opacity="0.55" stroke="' + (level === 4 ? '#d97706' : '#94a3b8') + '" stroke-width="2" stroke-dasharray="4 2"/>' +
        '<text x="462" y="102" text-anchor="middle" font-size="10" font-weight="700">DNA & Segmen Gen</text>' +
        '</svg>';
    }

    function setMendelMode(mode) {
      mendelMode = mode;
      document.getElementById('m-mode-mono').classList.toggle('tab-active', mode === 'mono');
      document.getElementById('m-mode-di').classList.toggle('tab-active', mode === 'di');
      renderMendel();
    }

    function renderMendel() {
      const ctrl = document.getElementById('mendel-controls');
      const out = document.getElementById('mendel-output');
      if (mendelMode === 'mono') {
        const opts = ['BB', 'Bb', 'bb'];
        ctrl.innerHTML =
          '<div><label>Induk 1 (B=Bulat, b=Kisut)</label><select onchange="monoP1=this.value;renderMendel()">' +
          opts.map(o => '<option value="' + o + '"' + (monoP1 === o ? ' selected' : '') + '>' + o + '</option>').join('') +
          '</select></div>' +
          '<div><label>Induk 2</label><select onchange="monoP2=this.value;renderMendel()">' +
          opts.map(o => '<option value="' + o + '"' + (monoP2 === o ? ' selected' : '') + '>' + o + '</option>').join('') +
          '</select></div>';

        const g1 = [monoP1[0], monoP1[1]];
        const g2 = [monoP2[0], monoP2[1]];
        let bulat = 0, kisut = 0;
        let rows = '';
        g1.forEach(a => {
          rows += '<tr><th>' + a + '</th>';
          g2.forEach(b => {
            const geno = [a, b].sort((x, y) => x === y ? 0 : x === 'B' ? -1 : 1).join('');
            const isBulat = geno.includes('B');
            if (isBulat) bulat++; else kisut++;
            rows += '<td><strong>' + geno + '</strong><br/><span style="font-size:0.78rem;">' + (isBulat ? 'Bulat' : 'Kisut') + '</span></td>';
          });
          rows += '</tr>';
        });
        out.innerHTML =
          '<div class="mono" style="font-size:0.9rem; font-weight:700;">Rasio Fenotipe: Bulat ' + bulat + '/4 (' + (bulat*25) + '%) : Kisut ' + kisut + '/4 (' + (kisut*25) + '%)</div>' +
          '<table class="punnett-table"><thead><tr><th>Gamet</th><th>' + g2[0] + '</th><th>' + g2[1] + '</th></tr></thead><tbody>' + rows + '</tbody></table>' +
          '<p class="meta-line" style="margin-top:8px;">Data simulasi peluang teoritis dominansi penuh.</p>';
      } else {
        const opts = ['BbKk', 'BBKK', 'bbkk', 'Bbkk', 'bbKk'];
        ctrl.innerHTML =
          '<div><label>Induk 1 (B=Bulat, K=Kuning)</label><select onchange="diP1=this.value;renderMendel()">' +
          opts.map(o => '<option value="' + o + '"' + (diP1 === o ? ' selected' : '') + '>' + o + '</option>').join('') +
          '</select></div>' +
          '<div><label>Induk 2</label><select onchange="diP2=this.value;renderMendel()">' +
          opts.map(o => '<option value="' + o + '"' + (diP2 === o ? ' selected' : '') + '>' + o + '</option>').join('') +
          '</select></div>';

        const gametes = (g) => {
          const r = [];
          [g[0], g[1]].forEach(b => [g[2], g[3]].forEach(k => r.push(b + k)));
          return r;
        };
        const g1 = gametes(diP1), g2 = gametes(diP2);
        const counts = { BK: 0, Bk: 0, bK: 0, bk: 0 };
        let rows = '';
        g1.forEach(a => {
          rows += '<tr><th>' + a + '</th>';
          g2.forEach(b => {
            const bp = [a[0], b[0]].sort((x, y) => x === y ? 0 : x === 'B' ? -1 : 1).join('');
            const kp = [a[1], b[1]].sort((x, y) => x === y ? 0 : x === 'K' ? -1 : 1).join('');
            const key = (bp.includes('B') ? 'B' : 'b') + (kp.includes('K') ? 'K' : 'k');
            counts[key]++;
            rows += '<td><strong class="mono">' + bp + kp + '</strong></td>';
          });
          rows += '</tr>';
        });
        out.innerHTML =
          '<div class="mono" style="font-size:0.86rem; font-weight:700;">Rasio 16 kotak — Bulat Kuning: ' + counts.BK + ' | Bulat Hijau: ' + counts.Bk + ' | Kisut Kuning: ' + counts.bK + ' | Kisut Hijau: ' + counts.bk + '</div>' +
          '<div style="overflow-x:auto;"><table class="punnett-table"><thead><tr><th>Gamet</th>' + g2.map(g => '<th>' + g + '</th>').join('') + '</tr></thead><tbody>' + rows + '</tbody></table></div>';
      }
    }

    function renderBio() {
      const m = document.getElementById('bio-microbe').value;
      const t = Number(document.getElementById('bio-temp').value);
      const h = Number(document.getElementById('bio-hours').value);
      const oxy = document.getElementById('bio-oxy').value === 'open';
      document.getElementById('bio-temp-val').textContent = t + ' °C';
      document.getElementById('bio-hours-val').textContent = h + ' jam';

      let cls = 'fb-ok', title = 'OPTIMAL · AKTIF', msg = 'Pertumbuhan mikroba seimbang menghasilkan pangan fermentasi berkualitas baik.';
      if (t > (m === 'lactobacillus' ? 48 : 40)) {
        cls = 'fb-err'; title = 'TERLALU PANAS · RUSAK';
        msg = 'Enzim mikroorganisme mengalami denaturasi pada suhu ' + t + ' °C sehingga bakteri pembusuk mendominasi.';
      } else if (m === 'rhizopus' && !oxy) {
        cls = 'fb-err'; title = 'KEDAP UDARA · GAGAL';
        msg = 'Kapang Rhizopus membutuhkan oksigen melalui pori kemasan. Wadah kedap udara menyebabkan kedelai berlendir.';
      } else if (t < 22 || h < 14) {
        cls = 'fb-warn'; title = 'LAMBAT · BELUM MATANG';
        msg = 'Suhu rendah atau waktu inkubasi singkat membuat fermentasi belum sempurna.';
      }
      document.getElementById('bio-result').innerHTML =
        '<div class="feedback ' + cls + '" style="margin-top:0;">' +
        '<strong>Data Simulasi Lab: ' + title + '</strong>' +
        '<p style="margin:6px 0 0;">' + msg + '</p>' +
        '<hr style="border:none; border-top:1px solid rgba(0,0,0,0.1); margin:10px 0;"/>' +
        '<p style="margin:0; font-size:0.84rem;"><strong>Pembanding Bioteknologi Modern:</strong> Produksi hormon insulin menggunakan bakteri <em>E. coli</em> yang disisipi gen insulin manusia (DNA rekombinan), berbeda dari fermentasi mikroba utuh di atas.</p>' +
        '</div>';
    }

    function renderKonsep() {
      const wrap = document.getElementById('konsep-container');
      wrap.innerHTML = CONFIG.konsepScreens.map((sc) =>
        '<div style="border:1px solid var(--border); border-radius:10px; padding:16px; margin-bottom:14px;">' +
        '<div class="meta-line">' + sc.meetingLabel + '</div>' +
        '<h3 style="margin:4px 0 8px;">' + sc.title + '</h3>' +
        '<p>' + sc.coreIdea + '</p>' +
        '<div class="grid-3">' + sc.terms.map(t => '<div style="background:var(--surface-alt); padding:10px; border-radius:8px;"><strong>' + t.term + '</strong><br/><span style="font-size:0.85rem;">' + t.meaning + '</span></div>').join('') + '</div>' +
        '<div class="grid-2" style="margin-top:10px;">' +
        '<div class="feedback fb-warn" style="margin:0;"><strong>Miskonsepsi:</strong> “' + sc.misconceptionMyth + '”</div>' +
        '<div class="feedback fb-ok" style="margin:0;"><strong>Fakta Ilmiah:</strong> ' + sc.misconceptionTruth + '</div>' +
        '</div>' +
        '</div>'
      ).join('');
    }

    function renderQuiz() {
      const wrap = document.getElementById('quiz-container');
      wrap.innerHTML = '';
      CONFIG.soalPenerapan.forEach((q, idx) => {
        const box = document.createElement('div');
        box.style.cssText = 'border:1px solid var(--border); border-radius:10px; padding:16px; margin-bottom:14px;';
        const selected = state.quizAnswers[q.id];
        const isCorrect = selected === q.correctId;

        let html = '<div class="meta-line">Tantangan ' + (idx + 1) + ' · ' + q.meetingLabel + '</div>' +
          '<p style="font-weight:700; margin:6px 0 12px;">' + q.question + '</p><div id="opts-' + q.id + '" style="display:grid; gap:8px;"></div>';

        if (selected) {
          html += '<div class="feedback ' + (isCorrect ? 'fb-ok' : 'fb-err') + '">' +
            '<strong>' + (isCorrect ? 'Tepat — Penalaran Sesuai' : 'Belum Tepat — Periksa Alasannya') + '</strong>' +
            '<p style="margin:4px 0 0;">' + (isCorrect ? q.feedbackCorrect : q.feedbackWrong) + '</p></div>';
        }
        box.innerHTML = html;
        wrap.appendChild(box);

        const optWrap = document.getElementById('opts-' + q.id);
        q.options.forEach(opt => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.style.textAlign = 'left';
          if (selected === opt.id) btn.className = isCorrect ? 'fb-ok' : 'fb-err';
          btn.textContent = opt.id.toUpperCase() + '. ' + opt.text;
          btn.onclick = () => {
            state.quizAnswers[q.id] = opt.id;
            saveState();
            updateScoreHeader();
            renderQuiz();
          };
          optWrap.appendChild(btn);
        });
      });
    }

    function renderReflectionSummary() {
      const chosen = CONFIG.pemantik.options.find(o => o.id === state.predictionChoice);
      document.getElementById('pred-summary').innerHTML =
        '<strong>Prediksi Awalmu (Babak 1):</strong> ' +
        (chosen ? chosen.id + '. ' + chosen.label : 'Belum dipilih') +
        (state.predictionReason ? '<br/><strong>Alasan awal:</strong> ' + state.predictionReason : '');
    }

    function downloadPDF() {
      if (!window.jspdf || !window.jspdf.jsPDF) {
        window.print();
        return;
      }
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF({ unit: 'mm', format: 'a4' });
      const today = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
      let y = 18;
      const addText = (txt, size, bold) => {
        doc.setFont('helvetica', bold ? 'bold' : 'normal');
        doc.setFontSize(size || 10);
        const lines = doc.splitTextToSize(String(txt), 174);
        if (y + lines.length * 5 > 278) { doc.addPage(); y = 18; }
        doc.text(lines, 18, y);
        y += lines.length * 4.8 + 2;
      };
      addText('LAPORAN BELAJAR MPI — ' + CONFIG.sekolah.toUpperCase(), 13, true);
      addText(CONFIG.mapel + ' · ' + CONFIG.topik, 10, false);
      y += 3;
      addText('Nama: ' + (state.studentName || '-') + '   |   Kelas: ' + state.studentClass + '   |   Tanggal: ' + today, 10, true);
      addText('Skor Penerapan: ' + getScore() + '/' + CONFIG.soalPenerapan.length, 10, true);
      y += 3;
      addText('1. Prediksi Awal (Babak 1): ' + (state.predictionChoice || '-') + ' — ' + (state.predictionReason || '-'), 10, false);
      addText('2. Jawaban Penerapan (Babak 4):', 10, true);
      CONFIG.soalPenerapan.forEach((q, i) => {
        const a = state.quizAnswers[q.id];
        addText('   Soal ' + (i + 1) + ': ' + (a ? a.toUpperCase() : '-') + ' (' + (a === q.correctId ? 'Benar' : 'Belum tepat') + ')', 10, false);
      });
      addText('3. Refleksi Perubahan Pemahaman: ' + (state.reflectionChanged || '-'), 10, false);
      addText('4. Keterkaitan Sehari-hari: ' + (state.reflectionDaily || '-'), 10, false);
      addText('5. Proyek Pangan Lokal: ' + (state.projectProduct || '-') + ' | Mikroba: ' + (state.projectMicrobe || '-'), 10, false);
      addText('   Langkah Kontrol: ' + (state.projectSteps || '-'), 10, false);
      addText('   Manfaat Gizi: ' + (state.projectNutrition || '-'), 10, false);
      doc.save('laporan-mpi-ipa-' + (state.studentName || 'siswa').toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.pdf');
    }

    function initUI() {
      document.getElementById('hdr-title').textContent = 'MPI ' + CONFIG.topik;
      document.getElementById('hdr-meta').textContent = CONFIG.sekolah + ' · ' + CONFIG.mapel + ' · ' + CONFIG.durasi;
      const clsSel = document.getElementById('inp-class');
      clsSel.innerHTML = CONFIG.kelasOptions.map(c => '<option value="' + c + '">' + c + '</option>').join('');
      document.getElementById('inp-name').value = state.studentName;
      clsSel.value = state.studentClass;
      document.getElementById('inp-pred-reason').value = state.predictionReason;
      document.getElementById('inp-ref-change').value = state.reflectionChanged;
      document.getElementById('inp-ref-daily').value = state.reflectionDaily;
      document.getElementById('inp-proj-prod').value = state.projectProduct;
      document.getElementById('inp-proj-mic').value = state.projectMicrobe;
      document.getElementById('inp-proj-step').value = state.projectSteps;
      document.getElementById('inp-proj-nut').value = state.projectNutrition;

      renderPemantik();
      setExpTab('gen');
      renderHierarchy(0);
      setMendelMode('mono');
      renderBio();
      renderKonsep();
      renderQuiz();
      updateScoreHeader();
      goBabak(state.babak || 1);
    }

    let bgmMutedByUser = false;
    function toggleMusic() {
      const audio = document.getElementById('bgm-audio');
      const btn = document.getElementById('bgm-btn');
      if (!audio) return;
      audio.volume = 0.35;
      if (audio.paused) {
        bgmMutedByUser = false;
        audio.play().then(() => { btn.textContent = 'Jeda Musik'; }).catch(() => {});
      } else {
        bgmMutedByUser = true;
        audio.pause();
        btn.textContent = 'Putar Musik';
      }
    }
    window.addEventListener('pointerdown', function unlockBgm() {
      const audio = document.getElementById('bgm-audio');
      const btn = document.getElementById('bgm-btn');
      if (audio && audio.paused && !bgmMutedByUser) {
        audio.volume = 0.35;
        audio.play().then(() => { if (btn) btn.textContent = 'Jeda Musik'; }).catch(() => {});
      }
    }, { once: true });

    loadState();
    initUI();
  <\/script>
</body>
</html>`;
}
