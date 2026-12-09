export interface PredictionOption {
  id: string;
  label: string;
  rationaleHint: string;
}

export interface ConceptScreen {
  id: string;
  meetingLabel: string;
  title: string;
  coreIdea: string;
  terms: Array<{ term: string; meaning: string }>;
  misconceptionMyth: string;
  misconceptionTruth: string;
  mascotSpeaker: 'dokter' | 'ahli_gizi';
  mascotNote: string;
}

export interface QuizQuestion {
  id: string;
  meetingLabel: string;
  contextTitle: string;
  question: string;
  options: Array<{ id: string; text: string }>;
  correctId: string;
  feedbackCorrect: string;
  feedbackWrong: string;
}

export interface SlideSpec {
  number: number;
  babak: string;
  title: string;
  text: string;
  visualDescription: string;
  interactiveElement: string;
  navigation: string;
  teacherNote: string;
  slideType?: 'content' | 'feedback_correct' | 'feedback_wrong';
}

export interface VisualAssetSpec {
  slot: string;
  keywords: string;
  usage: string;
}

export const MPI_CONFIG = {
  school: 'SMP Negeri 10 Jember',
  subject: 'IPA — Kelas 9 / Fase D',
  topic: 'Pewarisan Sifat dan Bioteknologi',
  duration: '± 120 menit (5 Pertemuan × 2 JP)',
  localContext: 'Edamame Jember, Kedelai Tempe Lokal, dan Tape Singkong',
  referenceNote: 'Diselaraskan dengan buku teks IPA SMP Kelas IX Kurikulum Merdeka',
  mascots: {
    dokter: {
      name: 'dr. Arya',
      role: 'Dokter Edukator Genetika',
      greeting: 'Mari kita telusuri bagaimana informasi sifat diwariskan dari sel ke keturunan.',
    },
    ahli_gizi: {
      name: 'Sari, S.Gz.',
      role: 'Ahli Gizi Pangan Lokal',
      greeting: 'Di Jember, sifat unggul tanaman dan kerja mikroba bersatu menjaga gizi dan ketahanan pangan.',
    },
  },
  langkah0: {
    konsepInti:
      'Sifat makhluk hidup diwariskan melalui gen pada DNA di dalam kromosom mengikuti pola matematis tertentu (Hukum Mendel), dan pemahaman atas gen serta organisme hidup diterapkan dalam bioteknologi—baik fermentasi pangan lokal maupun rekayasa modern—untuk mendukung kesehatan dan ketahanan pangan.',
    subkonsep: [
      {
        pertemuan: 'Pertemuan 1 (2 JP)',
        tujuan: 'Menganalisis hubungan antara kromosom, DNA, dan gen sebagai materi genetik.',
        pokok: 'Sel → inti sel (nukleus) → kromosom → DNA → gen (segmen penentu sifat) → pasangan alel dominan dan resesif.',
      },
      {
        pertemuan: 'Pertemuan 2 (2 JP)',
        tujuan: 'Menerapkan prinsip persilangan monohibrid (Hukum Mendel I) untuk memprediksi rasio keturunan.',
        pokok: 'Hukum Segregasi (pemisahan alel saat pembentukan gamet), genotipe vs fenotipe, Papan Punnett 2×2, rasio F2 3:1 (fenotipe) dan 1:2:1 (genotipe).',
      },
      {
        pertemuan: 'Pertemuan 3 (2 JP)',
        tujuan: 'Menerapkan prinsip persilangan dihibrid (Hukum Mendel II) untuk memprediksi rasio keturunan.',
        pokok: 'Hukum Asortasi Bebas (pengelompokan bebas alel tak terpaut), gamet dua sifat beda, Papan Punnett 4×4, rasio fenotipe F2 9:3:3:1.',
      },
      {
        pertemuan: 'Pertemuan 4 (2 JP)',
        tujuan: 'Membedakan prinsip dasar bioteknologi konvensional dan modern beserta contoh produknya.',
        pokok: 'Fermentasi mikroorganisme utuh (tempe Rhizopus, tape Saccharomyces, yoghurt Lactobacillus) vs rekayasa genetika/DNA rekombinan (insulin), kultur jaringan, serta dampak & keamanan hayati.',
      },
      {
        pertemuan: 'Pertemuan 5 (2 JP)',
        tujuan: 'Merancang dan mempresentasikan proyek pembuatan produk bioteknologi konvensional sebagai solusi alternatif ketahanan pangan.',
        pokok: 'Perancangan proyek pangan lokal (bahan, mikroba, kontrol suhu & waktu, kebersihan, nilai gizi, dan presentasi hasil).',
      },
    ],
    prasyarat:
      'Siswa telah memahami struktur dasar sel (inti sel/nukleus), reproduksi sel serta sel kelamin (gamet), dan mengenal produk pangan fermentasi di sekitar mereka seperti tempe dan tape.',
    miskonsepsi: [
      {
        mitos: 'Sifat orang tua diwariskan ke anak melalui aliran darah.',
        pelurusan: 'Babak 3 (Layar 1): Informasi sifat dibawa oleh DNA dalam kromosom di inti sel sperma dan ovum, bukan oleh darah.',
      },
      {
        mitos: 'Alel resesif hilang dari tubuh jika sifatnya tidak tampak, dan alel dominan selalu lebih unggul atau paling banyak jumlahnya.',
        pelurusan: 'Babak 3 (Layar 2): Alel resesif tetap tersimpan berpasangan pada individu heterozigot (mis. Bb) dan dapat muncul lagi pada keturunan berikutnya; dominan hanya berarti menutupi ekspresi alel pasangannya.',
      },
      {
        mitos: 'Bioteknologi hanya mencakup rekayasa laboratorium canggih seperti kloning atau transgenik.',
        pelurusan: 'Babak 3 (Layar 3): Pembuatan tempe kedelai dan tape singkong dengan ragi merupakan bioteknologi konvensional karena memanfaatkan proses biologis mikroorganisme.',
      },
      {
        mitos: 'Gen menentukan 100% hasil akhir tanpa dipengaruhi lingkungan.',
        pelurusan: 'Babak 3 (Layar 2 & 3): Fenotipe merupakan hasil interaksi genotipe dan lingkungan (nutrisi, suhu, cahaya, dan kondisi pengolahan pangan).',
      },
    ],
    modelDanBatas: [
      {
        model: 'Diagram Hierarki Sel–Kromosom–DNA–Gen',
        batas: 'Menyederhanakan lipatan kromatin 3D; bentuk kromosom menyerupai huruf X hanya terlihat jelas saat sel bersiap membelah.',
      },
      {
        model: 'Papan Catur Punnett (Monohibrid & Dihibrid)',
        batas: 'Mengasumsikan dominansi penuh, gen tidak terpaut, dan rasio (3:1 atau 9:3:3:1) adalah peluang statistik pada populasi besar, bukan jaminan mutlak pada jumlah anak sedikit.',
      },
      {
        model: 'Kurva Simulasi Laju Fermentasi',
        batas: 'Menampilkan data simulasi hubungan suhu (°C) dan lama inkubasi (jam) pada kondisi ideal; di dunia nyata juga dipengaruhi kelembapan, oksigen, dan sanitasi.',
      },
    ],
    interaksiUtama:
      'Simulator Terpadu Genetika & Bioteknologi (Babak 2): Siswa menggeser pembesaran sel ke gen, memilih kombinasi genotipe induk (monohibrid/dihibrid) untuk melihat pemisahan gamet dan Papan Punnett secara langsung, lalu mengatur suhu serta jenis mikroorganisme fermentasi. Interaksi ini memaksa siswa mengamati sebab-akibat (variabel → mekanisme → rasio/produk) sebelum membaca istilah baku.',
  },
  pemantik: {
    phenomenonTitle: 'Misteri Kebun Edamame dan Dapur Tempe di Jember',
    phenomenonText:
      'Di Jember, petani menyilangkan dua tanaman kedelai edamame berbiji bulat kuning hingga menghasilkan keturunan yang sebagian bijinya justru kisut hijau. Sementara itu, di dapur keluarga, biji kedelai yang sama diolah menjadi tempe berprotein tinggi dengan bantuan kapang, sedangkan di rumah sakit, pasien diabetes menggunakan hormon insulin yang diproduksi bakteri.',
    question:
      'Menurut dugaan awalmu, mengapa sifat biji kisut bisa muncul kembali pada keturunan tanaman induk yang berbiji bulat, dan apakah pembuatan tempe di rumah termasuk bioteknologi?',
    options: [
      {
        id: 'A',
        label: 'Sifat kisut tetap tersimpan sebagai gen tersembunyi (resesif) di induk bulat, dan tempe termasuk bioteknologi konvensional.',
        rationaleHint: 'Prediksi ini mengaitkan sifat tersembunyi dengan pasangan alel serta mengenali peran mikroba pada tempe.',
      },
      {
        id: 'B',
        label: 'Sifat kisut muncul karena gen bulat rusak oleh cuaca, sedangkan tempe bukan bioteknologi karena dibuat tanpa alat lab.',
        rationaleHint: 'Banyak siswa mengira sifat resesif terjadi karena kerusakan gen dan bioteknologi harus selalu modern.',
      },
      {
        id: 'C',
        label: 'Sifat biji diwariskan lewat cairan batang tanaman, dan hanya pembuatan insulin yang termasuk bioteknologi.',
        rationaleHint: 'Dugaan ini membantu kita menguji di mana sebenarnya informasi genetik tersimpan.',
      },
    ] as PredictionOption[],
  },
  conceptScreens: [
    {
      id: 'konsep-1',
      meetingLabel: 'Pertemuan 1 · Materi Genetik',
      title: 'Dari Sel hingga Gen: Peta Lokasi Pewarisan Sifat',
      coreIdea:
        'Di dalam inti sel (nukleus) terdapat benang-benang padat bernama kromosom. Kromosom tersusun dari lilitan molekul DNA, dan potongan DNA yang membawa instruksi sifat tertentu disebut gen. Setiap gen memiliki variasi bentuk yang disebut alel (dominan disimbolkan huruf besar, resesif huruf kecil).',
      terms: [
        { term: 'Kromosom', meaning: 'Struktur di inti sel yang mengemas dan membawa DNA saat pembelahan sel.' },
        { term: 'DNA', meaning: 'Molekul untai ganda yang menyimpan kode informasi genetik.' },
        { term: 'Gen & Alel', meaning: 'Segmen DNA penentu sifat; bentuk alternatifnya disebut alel (mis. B dan b).' },
      ],
      misconceptionMyth: 'Sifat orang tua diturunkan ke anak melalui darah.',
      misconceptionTruth:
        'Ternyata sifat diturunkan melalui materi genetik (DNA & gen) di dalam inti sel sperma dan sel ovum saat pembuahan, bukan melalui darah.',
      mascotSpeaker: 'dokter',
      mascotNote: 'dr. Arya: Dalam layanan konseling genetik, dokter memeriksa susunan gen pada DNA sel pasien, bukan golongan darah semata.',
    },
    {
      id: 'konsep-2',
      meetingLabel: 'Pertemuan 2 & 3 · Hukum Mendel I & II',
      title: 'Mengapa Sifat Tersembunyi Bisa Muncul Lagi?',
      coreIdea:
        'Saat sel kelamin (gamet) terbentuk, pasangan alel berpisah secara bebas (Hukum Mendel I: Segregasi) sehingga tiap gamet membawa satu alel per sifat. Jika ada dua sifat beda yang tidak saling terpaut, alel dari sifat berbeda bergabung secara bebas (Hukum Mendel II: Asortasi Bebas). Susunan gen disebut genotipe (mis. Bb), sedangkan sifat yang tampak disebut fenotipe (mis. Biji Bulat).',
      terms: [
        { term: 'Genotipe vs Fenotipe', meaning: 'Genotipe adalah kode gen (BB, Bb, bb); fenotipe adalah wujud yang diamati akibat interaksi gen dan lingkungan.' },
        { term: 'Hukum Mendel I (Segregasi)', meaning: 'Pasangan alel (Bb) berpisah saat membentuk gamet menjadi B dan b. Rasio fenotipe F2 monohibrid dominan penuh = 3 : 1.' },
        { term: 'Hukum Mendel II (Asortasi Bebas)', meaning: 'Pada persilangan dihibrid (BbKk × BbKk), terbentuk 4 jenis gamet (BK, Bk, bK, bk) dengan rasio fenotipe F2 = 9 : 3 : 3 : 1.' },
      ],
      misconceptionMyth: 'Alel resesif hilang jika induknya tampak dominan, dan sifat dominan selalu lebih unggul atau paling banyak.',
      misconceptionTruth:
        'Ternyata alel resesif (b) tetap utuh pada individu Bb dan dapat bertemu kembali membentuk bb saat persilangan. Istilah dominan hanya berarti menutupi ekspresi alel pasangannya, bukan berarti lebih baik atau selalu mayoritas.',
      mascotSpeaker: 'dokter',
      mascotNote: 'dr. Arya: Ingat, rasio 3:1 atau 9:3:3:1 adalah peluang statistik. Lingkungan (nutrisi & perawatan) juga memengaruhi ekspresi sifat akhir.',
    },
    {
      id: 'konsep-3',
      meetingLabel: 'Pertemuan 4 & 5 · Bioteknologi & Ketahanan Pangan',
      title: 'Konvensional vs Modern: Mikroba Dapur hingga Rekayasa DNA',
      coreIdea:
        'Bioteknologi memanfaatkan organisme hidup, sel, atau bagiannya untuk menghasilkan produk bermanfaat. Bioteknologi konvensional mengandalkan fermentasi mikroorganisme utuh (seperti kapang Rhizopus pada tempe dan ragi Saccharomyces pada tape/roti), sedangkan bioteknologi modern memanipulasi langsung materi genetik atau sel (seperti DNA rekombinan penghasil insulin dan kultur jaringan tanaman unggul).',
      terms: [
        { term: 'Bioteknologi Konvensional', meaning: 'Menggunakan mikroorganisme utuh melalui fermentasi; teknologi sederhana, misalnya tempe, tape, yoghurt, kecap.' },
        { term: 'Bioteknologi Modern', meaning: 'Mengubah atau menggabungkan materi genetik/sel secara terarah, misalnya produksi insulin oleh bakteri transgenik dan kultur jaringan.' },
        { term: 'Keamanan Hayati & Etika', meaning: 'Penerapan bioteknologi wajib diawasi agar tidak mengganggu keseimbangan ekosistem atau menimbulkan risiko alergi/etika.' },
      ],
      misconceptionMyth: 'Tempe dan tape bukan bioteknologi karena tidak menggunakan rekayasa DNA di laboratorium.',
      misconceptionTruth:
        'Ternyata keduanya adalah bioteknologi konvensional! Kapang Rhizopus memecah protein kompleks kedelai menjadi asam amino yang lebih mudah dicerna tubuh dan meningkatkan ketersediaan gizi.',
      mascotSpeaker: 'ahli_gizi',
      mascotNote: 'Sari, S.Gz.: Dengan menjaga suhu 30–35 °C dan kebersihan saat fermentasi tempe, kita turut menjaga ketahanan pangan lokal yang bergizi.',
    },
  ] as ConceptScreen[],
  quizQuestions: [
    {
      id: 'q1',
      meetingLabel: 'Pertemuan 1 · Materi Genetik',
      contextTitle: 'Analisis Struktur Pembawa Sifat',
      question:
        'Urutan tingkat organisasi materi genetik dari struktur terbesar yang terlihat saat pembelahan sel hingga unit instruksi terkecil penentu sifat adalah...',
      options: [
        { id: 'a', text: 'Gen → DNA → Kromosom → Inti Sel' },
        { id: 'b', text: 'Inti Sel → Kromosom → DNA → Gen' },
        { id: 'c', text: 'DNA → Inti Sel → Gen → Kromosom' },
        { id: 'd', text: 'Kromosom → Gen → Inti Sel → DNA' },
      ],
      correctId: 'b',
      feedbackCorrect:
        'Tepat! Di dalam inti sel (nukleus) tersimpan kromosom; kromosom adalah DNA yang terkemas rapat bersama protein, dan gen merupakan segmen khusus pada DNA yang mengode sifat tertentu.',
      feedbackWrong:
        'Belum tepat. Coba bayangkan seperti perpustakaan: ruangannya adalah Inti Sel, rak bukunya Kromosom, buku panjangnya DNA, dan satu bab instruksi sifat di dalamnya adalah Gen.',
    },
    {
      id: 'q2',
      meetingLabel: 'Pertemuan 2 · Monohibrid (Mendel I)',
      contextTitle: 'Pemuliaan Kedelai Lokal Jember',
      question:
        'Petani menyilangkan kedelai berbiji bulat heterozigot (Bb) dengan kedelai berbiji kisut (bb). Gen B (bulat) dominan penuh terhadap b (kisut). Jika dihasilkan 200 tanaman keturunan, perkiraan jumlah tanaman berbiji bulat adalah...',
      options: [
        { id: 'a', text: '50 tanaman (25%)' },
        { id: 'b', text: '100 tanaman (50%)' },
        { id: 'c', text: '150 tanaman (75%)' },
        { id: 'd', text: '200 tanaman (100%)' },
      ],
      correctId: 'b',
      feedbackCorrect:
        'Benar! Induk Bb menghasilkan gamet B dan b, sedangkan induk bb hanya menghasilkan gamet b. Hasil persilangannya adalah 50% Bb (bulat) dan 50% bb (kisut), sehingga 50% × 200 = 100 tanaman.',
      feedbackWrong:
        'Periksa kembali gamet induknya: persilangan ini bukan Bb × Bb (yang hasilnya 75%), melainkan Bb × bb (persilangan uji). Gamet B dan b bertemu dengan b sehingga peluangnya 1 Bb : 1 bb (50% : 50%).',
    },
    {
      id: 'q3',
      meetingLabel: 'Pertemuan 3 · Dihibrid (Mendel II)',
      contextTitle: 'Seleksi Dua Sifat Unggul Edamame',
      question:
        'Pada persilangan dihibrid sesama tanaman edamame heterozigot BbKk × BbKk (B = bulat, b = kisut; K = kuning, k = hijau), bagaimana perbandingan fenotipe F2 menurut Hukum Asortasi Bebas jika gen tidak terpaut?',
      options: [
        { id: 'a', text: '9 Bulat Kuning : 3 Bulat Hijau : 3 Kisut Kuning : 1 Kisut Hijau' },
        { id: 'b', text: '3 Bulat Kuning : 1 Kisut Hijau' },
        { id: 'c', text: '1 Bulat Kuning : 2 Bulat Hijau : 1 Kisut Hijau' },
        { id: 'd', text: '12 Bulat Kuning : 4 Kisut Hijau' },
      ],
      correctId: 'a',
      feedbackCorrect:
        'Tepat! Masing-masing induk BbKk membentuk 4 jenis gamet (BK, Bk, bK, bk). Kombinasi 16 kotak Punnett menghasilkan rasio klasik 9 : 3 : 3 : 1 untuk dua sifat beda yang berpasangan bebas.',
      feedbackWrong:
        'Ingat Hukum Mendel II (Asortasi Bebas): tiap induk BbKk menghasilkan 4 variasi gamet (BK, Bk, bK, bk), bukan hanya BK dan bk. Silakan cek Papan Punnett 4×4 di Babak Eksplorasi untuk melihat munculnya kombinasi baru Bulat Hijau dan Kisut Kuning.',
    },
    {
      id: 'q4',
      meetingLabel: 'Pertemuan 4 & 5 · Bioteknologi & Solusi Pangan',
      contextTitle: 'Membedakan Prinsip & Menangani Fermentasi Gagal',
      question:
        'Siswa kelas 9 SMPN 10 Jember membuat tempe kedelai gagal: kedelai berlendir dan berbau busuk karena suhu ruang mencapai 44 °C dan wadah tertutup rapat tanpa lubang udara. Sementara itu, produk lain di apotek berupa insulin diproduksi bakteri Escherichia coli yang disisipi gen manusia. Pernyataan yang tepat adalah...',
      options: [
        { id: 'a', text: 'Pembuatan insulin termasuk bioteknologi konvensional; kegagalan tempe terjadi karena kapang kekurangan nutrisi gula.' },
        { id: 'b', text: 'Tempe termasuk bioteknologi konvensional (fermentasi Rhizopus butuh suhu ±30–35 °C dan cukup oksigen), sedangkan insulin termasuk bioteknologi modern (DNA rekombinan).' },
        { id: 'c', text: 'Keduanya merupakan bioteknologi modern karena sama-sama memakai mikroorganisme hidup.' },
        { id: 'd', text: 'Kegagalan tempe membuktikan bakteri asam laktat harus ditambahkan agar Rhizopus bertahan di suhu 44 °C.' },
      ],
      correctId: 'b',
      feedbackCorrect:
        'Analisis ilmiah yang sangat baik! Rhizopus oligosporus bersifat aerob (butuh oksigen melalui pori plastik) dan tumbuh optimal pada suhu hangat ±30–35 °C; suhu 44 °C menghambat kapang dan memicu bakteri pembusuk. Sebaliknya, penyisipan gen insulin manusia ke DNA bakteri adalah prinsip DNA rekombinan (bioteknologi modern).',
      feedbackWrong:
        'Perhatikan dua hal penting: (1) pembeda utama konvensional vs modern bukan "pakai mikroba atau tidak", melainkan ada/tidaknya manipulasi langsung materi genetik (DNA rekombinan); (2) kapang tempe (Rhizopus) butuh oksigen dan suhu ruang hangat (±30–35 °C), bukan suhu 44 °C atau wadah kedap udara.',
    },
  ] as QuizQuestion[],
  slides16x9: [
    {
      number: 1,
      babak: 'Pembuka',
      title: 'Pewarisan Sifat & Bioteknologi untuk Ketahanan Pangan',
      text: 'IPA Kelas IX (Fase D) · SMP Negeri 10 Jember · Dipandu dr. Arya & Sari, S.Gz.',
      visualDescription: 'Latar putih bersih dengan ilustrasi vektor heliks DNA tersambung dengan polong edamame lokal Jember dan papan tempe segar.',
      interactiveElement: 'Tombol aksi tunggal: [Mulai Pelajaran] menuju Slide 2.',
      navigation: 'Beranda · Lanjut →',
      teacherNote: 'Perkenalkan maskot dr. Arya (genetika/kesehatan) dan Sari, S.Gz. (gizi pangan lokal). Sampaikan bahwa 5 pertemuan akan berujung pada proyek pangan lokal.',
    },
    {
      number: 2,
      babak: '1. Pemantik',
      title: 'Mengapa Sifat Biji Kisut Bisa Muncul dari Induk Bulat?',
      text: 'Di kebun edamame Jember, dua tanaman berbiji bulat disilangkan, tetapi sebagian keturunannya berbiji kisut. Sementara di dapur, kedelai diubah menjadi tempe.',
      visualDescription: 'Foto/ilustrasi dua tanaman kedelai induk (biji bulat) menghasilkan keturunan (3 bulat, 1 kisut) di sebelah kiri, dan kedelai → tempe di kanan.',
      interactiveElement: 'Polling klik 3 pilihan prediksi awal (A, B, C) dengan hyperlink ke konfirmasi prediksi.',
      navigation: '← Kembali · Beranda · Lanjut →',
      teacherNote: 'Minta siswa memilih prediksi sebelum membahas rumus! Catat jumlah siswa yang mengira sifat diwariskan lewat darah atau gen hilang.',
    },
    {
      number: 3,
      babak: '2. Eksplorasi (P1)',
      title: 'Zoom Sel ke Gen: Di Mana Sifat Tersimpan?',
      text: 'Klik tiap lapisan pembesaran: Sel → Nukleus → Kromosom → DNA → Gen.',
      visualDescription: 'Diagram 5 tahap pembesaran sel eukariotik hingga segmen pita DNA berlabel "Gen B (Bulat)" dan "Gen b (Kisut)".',
      interactiveElement: '5 tombol lapisan interaktif (klik memunculkan kotak info singkat per tingkat organisasi).',
      navigation: '← Kembali · Beranda · Lanjut →',
      teacherNote: 'Tekankan analogi perpustakaan dan sebutkan batas model: kromosom bentuk X hanya tampak saat sel membelah.',
    },
    {
      number: 4,
      babak: '3. Konsep (P1)',
      title: 'Ternyata... Sifat Diwariskan Lewat Gen, Bukan Darah',
      text: 'Kromosom membawa DNA. Segmen DNA pengatur sifat disebut gen, yang hadir berpasangan sebagai alel (dominan B, resesif b).',
      visualDescription: 'Pasangan kromosom homolog dengan pita alel sejajar: BB (homozigot dominan), Bb (heterozigot), bb (homozigot resesif).',
      interactiveElement: 'Kartu "Mitos vs Fakta" yang terbuka saat diklik.',
      navigation: '← Kembali · Beranda · Lanjut →',
      teacherNote: 'Luruskan miskonsepsi #1 (darah) dan tegaskan bahwa pada Bb, alel b tidak hilang.',
    },
    {
      number: 5,
      babak: '2. Eksplorasi (P2)',
      title: 'Simulasi Monohibrid (Hukum Mendel I)',
      text: 'Uji persilangan Bb × Bb dan Bb × bb menggunakan Papan Punnett 2×2.',
      visualDescription: 'Bagan pemisahan gamet (panah segregasi) masuk ke tabel 2×2 lengkap dengan ikon bentuk biji bulat dan kisut.',
      interactiveElement: 'Hyperlink pilihan skenario induk: [Bb × Bb (Rasio 3:1)] atau [Bb × bb (Rasio 1:1)].',
      navigation: '← Kembali · Beranda · Lanjut →',
      teacherNote: 'Bimbing siswa mengamati mengapa gamet hanya membawa 1 alel (Hukum Segregasi).',
    },
    {
      number: 6,
      babak: '3. Konsep (P2)',
      title: 'Genotipe, Fenotipe, dan Batas Peluang Mendel',
      text: 'Genotipe = susunan gen (Bb); Fenotipe = sifat tampak (Bulat). Rasio 3:1 adalah peluang pada jumlah keturunan besar.',
      visualDescription: 'Tabel perbandingan Genotipe vs Fenotipe + catatan dr. Arya tentang peran faktor lingkungan.',
      interactiveElement: 'Tombol toggle [Lihat Contoh Manusia] vs [Contoh Tanaman].',
      navigation: '← Kembali · Beranda · Lanjut →',
      teacherNote: 'Luruskan miskonsepsi #2: dominan tidak selalu paling banyak di populasi (contoh: jari berlebih/polidaktili dominan namun langka).',
    },
    {
      number: 7,
      babak: '2. Eksplorasi (P3)',
      title: 'Simulasi Dihibrid: Dua Sifat Sekaligus (Mendel II)',
      text: 'Persilangan BbKk × BbKk: Mengamati 4 gamet (BK, Bk, bK, bk) dalam Papan Punnett 4×4.',
      visualDescription: 'Grid 4×4 berlabel jelas (bentuk bulat/kisut + warna kuning/hijau dengan ikon tekstur berbeda agar aksesibel).',
      interactiveElement: 'Klik kelompok fenotipe untuk menyorot 9 : 3 : 3 : 1 pada grid.',
      navigation: '← Kembali · Beranda · Lanjut →',
      teacherNote: 'Soroti munculnya kombinasi baru (Bulat Hijau & Kisut Kuning) akibat Hukum Asortasi Bebas.',
    },
    {
      number: 8,
      babak: '2. Eksplorasi (P4)',
      title: 'Lab Fermentasi Konvensional vs Bioteknologi Modern',
      text: 'Atur suhu (°C) dan oksigen pada tempe Rhizopus, lalu bandingkan dengan proses DNA rekombinan insulin.',
      visualDescription: 'Split visual: Kiri alur fermentasi tempe/tape/yoghurt; Kanan diagram plasmid bakteri disisipi gen insulin.',
      interactiveElement: 'Tombol pilih suhu [20 °C], [32 °C Optimal], [45 °C Rusak] yang mengubah kondisi visual tempe.',
      navigation: '← Kembali · Beranda · Lanjut →',
      teacherNote: 'Sari, S.Gz. menjelaskan mengapa suhu terlalu panas dan plastik tanpa tusukan udara membuat tempe gagal.',
    },
    {
      number: 9,
      babak: '3. Konsep (P4)',
      title: 'Peta Perbandingan Bioteknologi & Keamanan Hayati',
      text: 'Konvensional: mikroba utuh & fermentasi. Modern: rekayasa gen/sel terarah. Keduanya wajib memperhatikan etika & kelestarian lingkungan.',
      visualDescription: 'Tabel kontras 4 kolom (Prinsip, Mikroba/Teknik, Contoh Pangan/Kesehatan, Tantangan Keamanan Hayati).',
      interactiveElement: 'Klik tiap contoh produk (Tempe, Tape, Insulin, Kultur Jaringan) untuk melihat manfaat & potensi risikonya.',
      navigation: '← Kembali · Beranda · Lanjut →',
      teacherNote: 'Luruskan miskonsepsi #3 bahwa tempe & tape memang bagian sah dari bioteknologi.',
    },
    {
      number: 10,
      babak: '4. Penerapan',
      title: 'Tantangan Kontekstual: Kasus Kebun & Dapur Jember',
      text: 'Pilih jawaban terbaik untuk kasus persilangan edamame Bb × bb dan kasus kegagalan fermentasi tempe pada suhu 44 °C.',
      visualDescription: 'Kartu kasus bernomor dengan 4 tombol pilihan jawaban yang terhubung ke slide umpan balik.',
      interactiveElement: 'Hyperlink opsi A/C/D ke Slide 11 (Umpan Balik Salah) dan opsi B ke Slide 12 (Umpan Balik Benar).',
      navigation: '← Kembali · Beranda · Lanjut →',
      teacherNote: 'Pastikan siswa tidak sekadar menebak, melainkan menyampaikan alasan ilmiahnya secara lisan.',
    },
    {
      number: 11,
      babak: 'Umpan Balik Salah',
      title: 'Mari Periksa Kembali Alasannya!',
      text: 'Cek dua hal: apakah gamet induk bb hanya menghasilkan satu jenis alel, dan apakah kapang tempe membutuhkan oksigen serta suhu hangat ±30–35 °C?',
      visualDescription: 'Ikon tanda seru ramah + ringkasan petunjuk visual dr. Arya dan Sari, S.Gz.',
      interactiveElement: 'Tombol wajib: [Coba Lagi ke Soal] kembali ke Slide 10.',
      navigation: '← Kembali ke Tantangan (Slide 10)',
      teacherNote: 'Slide khusus umpan balik salah (tidak langsung memberi kunci, tetapi membimbing penalaran).',
      slideType: 'feedback_wrong',
    },
    {
      number: 12,
      babak: 'Umpan Balik Benar',
      title: 'Tepat! Penalaran Ilmiahmu Sesuai Bukti',
      text: 'Persilangan Bb × bb menghasilkan rasio 1:1 (50% bulat), sedangkan tempe adalah bioteknologi konvensional dengan Rhizopus aerob pada suhu optimal ±30–35 °C.',
      visualDescription: 'Centang hijau bertuliskan "TERVERIFIKASI" + diagram ringkas Punnett 1:1 dan hifa Rhizopus sehat.',
      interactiveElement: 'Tombol [Lanjut ke Proyek & Refleksi] menuju Slide 13.',
      navigation: 'Lanjut ke Slide 13 →',
      teacherNote: 'Minta satu siswa merangkum ulang dengan kalimatnya sendiri sebelum masuk tahap proyek.',
      slideType: 'feedback_correct',
    },
    {
      number: 13,
      babak: '5. Proyek & Refleksi (P5)',
      title: 'Rancangan Proyek Pangan Lokal & Refleksi Akhir',
      text: 'Bandingkan dengan dugaan awalmu! Lalu rancang proyek pangan fermentasi lokal (bahan, mikroba, kontrol variabel, manfaat gizi) untuk dipresentasikan.',
      visualDescription: 'Templat kanvas 4 kotak proyek ketahanan pangan SMPN 10 Jember + pertanyaan refleksi penutup.',
      interactiveElement: 'Tombol [Unduh Lembar Proyek / Kembali ke Beranda].',
      navigation: '← Kembali · Beranda (Slide 1)',
      teacherNote: 'Pertemuan 5 difokuskan pada presentasi produk kelompok, uji organoleptik aman (aroma, tekstur hifa, kebersihan), dan refleksi manfaat bagi masyarakat Jember.',
    },
  ] as SlideSpec[],
  visualAssets: [
    {
      slot: 'Maskot Dokter & Ahli Gizi',
      keywords: 'flat vector doctor character nutritionist clean medical education illustration',
      usage: 'Pemandu petunjuk singkat di sudut layar/slide (sudah tersedia SVG bawaan di versi HTML).',
    },
    {
      slot: 'Hierarki Sel – Kromosom – DNA – Gen',
      keywords: 'cell nucleus chromosome DNA gene hierarchy diagram biology textbook clean',
      usage: 'Slide 3 & 4 (Pertemuan 1 — materi genetik).',
    },
    {
      slot: 'Polong & Biji Edamame/Kedelai',
      keywords: 'edamame soybean smooth wrinkled seed genetics mendel vector illustration',
      usage: 'Slide 2, 5, 7 (Konteks lokal Jember untuk Monohibrid & Dihibrid).',
    },
    {
      slot: 'Kapang Rhizopus & Proses Tempe',
      keywords: 'tempeh fermentation rhizopus oligosporus hyphae microbiology diagram',
      usage: 'Slide 8 & 9 (Bioteknologi konvensional & kontrol suhu).',
    },
    {
      slot: 'Diagram DNA Rekombinan Insulin',
      keywords: 'recombinant DNA insulin plasmid bacteria biotechnology simple diagram',
      usage: 'Slide 8 & 9 (Pembanding bioteknologi modern).',
    },
  ] as VisualAssetSpec[],
  qualityChecklist: [
    { item: 'Seluruh elemen mendukung satu konsep inti (pewarisan sifat melalui gen & penerapannya dalam bioteknologi pangan/kesehatan).', status: true },
    { item: 'Konsep dan istilah akurat untuk jenjang SMP Kelas 9 (Fase D); 4 miskonsepsi umum diluruskan eksplisit.', status: true },
    { item: 'Alur 5 babak lengkap: Pemantik (prediksi) → Eksplorasi (interaktif) → Penjelasan Konsep → Penerapan (umpan balik alasan) → Refleksi & Proyek.', status: true },
    { item: 'Kalimat ringkas; satu ide utama per layar/slide; istilah baru dijelaskan saat pertama muncul.', status: true },
    { item: 'Umpan balik kuis menjelaskan alasan ilmiah, bukan sekadar benar/salah, serta makna visual tidak hanya bergantung pada warna.', status: true },
    { item: 'Tampilan responsif untuk layar HP siswa maupun proyektor kelas, dapat dioperasikan dengan keyboard, dan menghormati prefers-reduced-motion.', status: true },
  ],
  teacherGuide: {
    urutanKegiatan: [
      { sesi: 'Pertemuan 1 (2 JP)', langkah: 'Buka Babak 1 (Pemantik) secara klasikal selama 10 menit untuk mengumpulkan prediksi awal siswa. Lanjutkan Babak 2 tab Materi Genetik (zoom sel–gen) dan Babak 3 Layar 1, lalu kerjakan Soal 1 di Babak 4.' },
      { sesi: 'Pertemuan 2 (2 JP)', langkah: 'Gunakan Simulator Monohibrid di Babak 2 untuk menguji Bb × Bb dan Bb × bb secara berpasangan di HP/laptop. Diskusikan batas model (peluang vs kepastian) di Babak 3 Layar 2 dan uji dengan Soal 2.' },
      { sesi: 'Pertemuan 3 (2 JP)', langkah: 'Gunakan Simulator Dihibrid (BbKk × BbKk) di Babak 2 untuk menemukan rasio 9:3:3:1 dan kombinasi fenotipe baru. Lanjutkan Soal 3 dan catatan interaksi gen-lingkungan.' },
      { sesi: 'Pertemuan 4 (2 JP)', langkah: 'Eksplorasi Lab Fermentasi di Babak 2 (ubah suhu & jenis mikroba) serta bandingkan dengan diagram DNA rekombinan insulin di Babak 3 Layar 3. Bahas Soal 4 dan aspek keamanan hayati.' },
      { sesi: 'Pertemuan 5 (2 JP)', langkah: 'Siswa mengisi kanvas proyek & refleksi di Babak 5 (membandingkan prediksi awal dengan pemahaman akhir), mengunduh laporan PDF sebagai bukti portofolio, lalu mempresentasikan rancangan/produk fermentasi lokal Jember.' },
    ],
    pemantikLisan: [
      'Jika kedua orang tua bergolongan darah atau berlesung pipi sama, mengapa ada anak yang memiliki ciri mirip kakek-neneknya?',
      'Mengapa rasio 3:1 pada Mendel tidak selalu berarti dari 4 anak biji pasti persis 3 bulat dan 1 kisut?',
      'Apa persamaan dan perbedaan mendasar antara ibu membuat tempe di rumah dengan ilmuwan memproduksi insulin di pabrik farmasi?',
      'Jika suhu ruang fermentasi terlalu panas atau plastik tempe lupa dilubangi, proses biologis apa yang terganggu?',
    ],
    caraMenilai: [
      'Diagnostik (Babak 1): Cek prediksi awal untuk memetakan miskonsepsi tanpa memberi nilai salah di awal.',
      'Formatif (Babak 2 & 4): Skor pemahaman konsep dari 4 soal penerapan berbasis penalaran (otomatis terhitung pada laporan PDF) + keaktifan mencoba kombinasi variabel di simulator.',
      'Sumatif Proyek (Babak 5): Rubrik proyek pangan lokal mencakup (1) ketepatan memilih mikroba & bahan lokal (25%), (2) kontrol variabel suhu/oksigen/kebersihan (30%), (3) penjelasan ilmiah & kandungan gizi (25%), dan (4) kejelasan presentasi serta refleksi (20%).',
    ],
  },
};
