import {
  CompetencyDomain,
  QuizQuestion,
  RaporIndicator,
  StudentTkaRecord,
} from '../types/learning';

export const DOMAIN_META: Record<
  CompetencyDomain,
  { label: string; shortLabel: string; description: string }
> = {
  struktur: {
    label: 'Struktur Data TKA & Rapor Pendidikan',
    shortLabel: 'Struktur TKA & Rapor',
    description:
      'Membedakan fungsi data diagnostik kelas pada TKA dan indikator makro satuan pendidikan pada Rapor Pendidikan.',
  },
  analisis_tka: {
    label: 'Analisis Butir & Pengelompokan TKA',
    shortLabel: 'Analisis Hasil TKA',
    description:
      'Membaca pola kesalahan soal, tingkat kognitif, dan memetakan kesiapan belajar siswa SD secara berdiferensiasi.',
  },
  rapor_pbd: {
    label: 'Siklus IRB Rapor Pendidikan (PBD)',
    shortLabel: 'Siklus IRB & PBD',
    description:
      'Menghubungkan indikator capaian A.1/A.2 dengan akar masalah D.1/D.2 hingga menyusun rencana Benahi.',
  },
  strategi_kelas: {
    label: 'Strategi Penguatan Lit-Num di Kelas SD',
    shortLabel: 'Strategi Kelas Lit-Num',
    description:
      'Menerapkan intervensi membaca teks informasi/sastra dan pendekatan Konkret-Piktorial-Abstrak (CPA) numerasi.',
  },
};

export const SAMPLE_TKA_STUDENTS: StudentTkaRecord[] = [
  {
    id: 's1',
    name: 'Alya Putri',
    literasiInformasi: 85,
    literasiSastra: 88,
    numerasiBilangan: 80,
    numerasiGeometriData: 78,
    overallScore: 83,
    commonError: 'Teliti, hanya keliru menafsirkan satuan luas gabungan pada soal cerita.',
  },
  {
    id: 's2',
    name: 'Bima Pratama',
    literasiInformasi: 48,
    literasiSastra: 62,
    numerasiBilangan: 52,
    numerasiGeometriData: 40,
    overallScore: 51,
    commonError: 'Kesulitan menarik kesimpulan tersirat dari tabel dan operasi pecahan tak senama.',
  },
  {
    id: 's3',
    name: 'Citra Lestari',
    literasiInformasi: 72,
    literasiSastra: 76,
    numerasiBilangan: 68,
    numerasiGeometriData: 64,
    overallScore: 70,
    commonError: 'Sudah memahami informasi tersurat, masih ragu saat membandingkan dua grafik batang.',
  },
  {
    id: 's4',
    name: 'Dimas Nugroho',
    literasiInformasi: 42,
    literasiSastra: 50,
    numerasiBilangan: 44,
    numerasiGeometriData: 38,
    overallScore: 44,
    commonError: 'Belum lancar menemukan ide pokok paragraf dan nilai tempat bilangan desimal.',
  },
  {
    id: 's5',
    name: 'Eka Wulandari',
    literasiInformasi: 90,
    literasiSastra: 86,
    numerasiBilangan: 84,
    numerasiGeometriData: 82,
    overallScore: 86,
    commonError: 'Mampu menalar dengan baik; siap diberi pengayaan proyek literasi data.',
  },
  {
    id: 's6',
    name: 'Fajar Hidayat',
    literasiInformasi: 60,
    literasiSastra: 66,
    numerasiBilangan: 58,
    numerasiGeometriData: 54,
    overallScore: 60,
    commonError: 'Sering terjebak pengecoh pada soal cerita dua langkah (penjumlahan lalu pembagian).',
  },
  {
    id: 's7',
    name: 'Gita Maharani',
    literasiInformasi: 78,
    literasiSastra: 82,
    numerasiBilangan: 74,
    numerasiGeometriData: 70,
    overallScore: 76,
    commonError: 'Cakap memahami bacaan; perlu penguatan estimasi keliling bangun tak beraturan.',
  },
  {
    id: 's8',
    name: 'Hadi Kurniawan',
    literasiInformasi: 52,
    literasiSastra: 58,
    numerasiBilangan: 49,
    numerasiGeometriData: 45,
    overallScore: 51,
    commonError: 'Membaca sekilas tanpa memverifikasi bukti kalimat pada teks informasi.',
  },
  {
    id: 's9',
    name: 'Intan Permata',
    literasiInformasi: 65,
    literasiSastra: 71,
    numerasiBilangan: 63,
    numerasiGeometriData: 59,
    overallScore: 65,
    commonError: 'Memahami konsep dasar perkalian, namun keliru membaca skala pada diagram gambar.',
  },
  {
    id: 's10',
    name: 'Joko Susilo',
    literasiInformasi: 45,
    literasiSastra: 54,
    numerasiBilangan: 40,
    numerasiGeometriData: 42,
    overallScore: 45,
    commonError: 'Membutuhkan pendampingan visual konkret untuk konsep pecahan senilai dan kosakata.',
  },
  {
    id: 's11',
    name: 'Kirana Dewi',
    literasiInformasi: 82,
    literasiSastra: 84,
    numerasiBilangan: 78,
    numerasiGeometriData: 75,
    overallScore: 80,
    commonError: 'Konsisten pada level penerapan; perlu latihan soal penalaran terbuka.',
  },
  {
    id: 's12',
    name: 'Lutfi Hakim',
    literasiInformasi: 68,
    literasiSastra: 64,
    numerasiBilangan: 72,
    numerasiGeometriData: 62,
    overallScore: 67,
    commonError: 'Kuat di hitungan bilangan, perlu latihan merefleksi pesan moral teks sastra.',
  },
];

export const SAMPLE_RAPOR_DATA: RaporIndicator[] = [
  {
    code: 'A.1',
    title: 'Kemampuan Literasi',
    score2025: 62.4,
    score2026: 68.5,
    category: 'Sedang',
    subIndicators: [
      {
        code: 'A.1.1',
        label: 'Kompetensi Membaca Teks Informasi',
        score: 52.1,
        category: 'Kurang',
        rootCauseCode: 'D.1.3',
        rootCauseLabel: 'Metode Pembelajaran Interaktif & Aktivasi Kognitif',
        rootCauseScore: 58.4,
        reflectionNote:
          'Siswa sudah cukup mampu mengenali teks sastra, tetapi kesulitan mengekstrak data dari infografis, tabel, dan teks informasi lintas mata pelajaran.',
        benahiActions: [
          'Membiasakan penggunaan pengatur grafis (Peta Pikiran/Tabel T-I-S) setiap membaca teks informasi di mapel IPAS & Bahasa Indonesia.',
          'Mengadakan sesi diskusi Komunitas Belajar (Kombel) sekolah untuk merancang pertanyaan tingkat interpretasi & evaluasi (bukan hanya hafalan fakta tersurat).',
          'Menyediakan pojok baca kelas dengan proporsi seimbang antara buku cerita dan buku pengetahuan bergambar.',
        ],
      },
      {
        code: 'A.1.2',
        label: 'Kompetensi Membaca Teks Sastra',
        score: 74.8,
        category: 'Baik',
        rootCauseCode: 'D.2.1',
        rootCauseLabel: 'Belajar tentang Pembelajaran di Komunitas',
        rootCauseScore: 66.2,
        reflectionNote:
          'Capaian teks sastra sudah Baik, namun perlu dijaga konsistensinya pada kemampuan mengevaluasi karakter tokoh dan amanat cerita.',
        benahiActions: [
          'Melanjutkan kegiatan membaca nyaring (Read Aloud) 15 menit dengan jeda prediksi alur cerita.',
          'Mengajak siswa membandingkan watak tokoh berdasarkan bukti dialog dalam teks.',
        ],
      },
      {
        code: 'A.1.3',
        label: 'Kompetensi Mengevaluasi & Merefleksi Isi Teks',
        score: 55.3,
        category: 'Kurang',
        rootCauseCode: 'D.1.2',
        rootCauseLabel: 'Dukungan Psikologis & Umpan Balik Konstruktif',
        rootCauseScore: 60.1,
        reflectionNote:
          'Guru masih dominan memberi pertanyaan tertutup (siapa, di mana, kapan) sehingga siswa jarang berlatih memberi alasan atas isi bacaan.',
        benahiActions: [
          'Menerapkan pertanyaan pemantik terbuka ("Mengapa menurutmu...", "Bukti apa yang mendukung...") pada asesmen formatif harian.',
          'Memberi umpan balik spesifik pada jawaban alasan siswa, bukan sekadar tanda benar atau salah.',
        ],
      },
    ],
  },
  {
    code: 'A.2',
    title: 'Kemampuan Numerasi',
    score2025: 56.0,
    score2026: 61.2,
    category: 'Sedang',
    subIndicators: [
      {
        code: 'A.2.1',
        label: 'Kompetensi pada Domain Bilangan',
        score: 64.5,
        category: 'Sedang',
        rootCauseCode: 'D.1.3',
        rootCauseLabel: 'Metode Pembelajaran Interaktif & Aktivasi Kognitif',
        rootCauseScore: 58.4,
        reflectionNote:
          'Siswa lancar melakukan prosedur hitung susun, tetapi keliru ketika operasi bilangan dikemas dalam konteks pecahan sehari-hari.',
        benahiActions: [
          'Menggunakan pendekatan Konkret–Piktorial–Abstrak (CPA) dengan batang pecahan atau kertas lipat sebelum mengenalkan rumus.',
          'Mengawali jam matematika dengan 5 menit "Number Talk" untuk membandingkan berbagai strategi hitung mental.',
        ],
      },
      {
        code: 'A.2.2',
        label: 'Kompetensi pada Domain Geometri & Pengukuran',
        score: 48.4,
        category: 'Kurang',
        rootCauseCode: 'D.2.2',
        rootCauseLabel: 'Refleksi atas Praktik Mengajar Guru',
        rootCauseScore: 54.9,
        reflectionNote:
          'Pembelajaran geometri di kelas terlalu berfokus pada hafalan rumus luas/keliling tanpa eksplorasi benda nyata di lingkungan sekolah.',
        benahiActions: [
          'Mengajak siswa mengukur objek nyata (ubin kelas, lapangan, meja) untuk membedakan konsep keliling dan luas.',
          'Mengintegrasikan masalah konversi satuan dalam kegiatan proyek memasak/berkebun atau P5.',
        ],
      },
      {
        code: 'A.2.3',
        label: 'Kompetensi Domain Data & Ketidakpastian',
        score: 53.7,
        category: 'Kurang',
        rootCauseCode: 'D.1.1',
        rootCauseLabel: 'Manajemen Kelas & Keterlibatan Siswa',
        rootCauseScore: 63.0,
        reflectionNote:
          'Siswa jarang dilibatkan mengumpulkan data kelas secara langsung untuk diolah menjadi piktogram atau diagram batang.',
        benahiActions: [
          'Membiasakan grafik data harian kelas (misal grafik kehadiran, jenis buah kesukaan, atau catatan cuaca mingguan).',
          'Melatih siswa membaca skala sumbu tegak dan membandingkan selisih antar kategori pada diagram.',
        ],
      },
    ],
  },
];

export interface StrategyPlaybookItem {
  focus: 'Literasi' | 'Numerasi';
  tier: 'Intervensi Khusus' | 'Dasar' | 'Cakap';
  targetDescription: string;
  dailyRoutine: string;
  teachingMedia: string;
  formativeCheck: string;
}

export const STRATEGY_PLAYBOOK: StrategyPlaybookItem[] = [
  {
    focus: 'Literasi',
    tier: 'Intervensi Khusus',
    targetDescription: 'Siswa kesulitan memahami kosakata dasar dan menemukan informasi tersurat pada teks pendek.',
    dailyRoutine:
      'Membaca terbimbing (Guided Reading) kelompok kecil 15 menit menggunakan teks berjenjang (leveled text) bergambar.',
    teachingMedia:
      'Kartu kata bergambar, teks 1–2 paragraf berjarak spasi lega, dan penanda warna untuk menandai kalimat kunci.',
    formativeCheck:
      'Siswa menjawab 2 pertanyaan lisan ("Siapa pelaku utama?" dan "Tunjukkan kalimat buktinya").',
  },
  {
    focus: 'Literasi',
    tier: 'Dasar',
    targetDescription: 'Siswa mampu menemukan informasi tersurat, tetapi masih kesulitan menyimpulkan isi teks informasi.',
    dailyRoutine:
      'Latihan melengkapi Pengatur Grafis (Peta Konsep / Tabel Sebab-Akibat) saat membaca teks IPAS atau Bahasa Indonesia.',
    teachingMedia:
      'Teks informasi pendek dilengkapi tabel/infografis sederhana dan kartu pertanyaan "Mengapa & Bagaimana".',
    formativeCheck:
      'Siswa menuliskan 1 kalimat simpulan dengan kata sendiri berdasarkan dua fakta berbeda di dalam bacaan.',
  },
  {
    focus: 'Literasi',
    tier: 'Cakap',
    targetDescription: 'Siswa mahir memahami bacaan dan siap mengevaluasi keakuratan serta membandingkan dua sumber teks.',
    dailyRoutine:
      'Diskusi berpasangan membandingkan dua bacaan berbeda sudut pandang lalu merangkum rekomendasi solusinya.',
    teachingMedia:
      'Dua teks/artikel pendek bertema lingkungan sekolah atau poster layanan masyarakat.',
    formativeCheck:
      'Siswa menulis tanggapan kritis disertai minimal 2 alasan berbasis bukti teks.',
  },
  {
    focus: 'Numerasi',
    tier: 'Intervensi Khusus',
    targetDescription: 'Siswa belum mantap pada nilai tempat bilangan dan makna operasi dasar dalam soal cerita.',
    dailyRoutine:
      'Pendekatan CPA tahap Konkret selama 15 menit sebelum latihan tulis: memodelkan soal dengan blok Dienes atau kancing warna.',
    teachingMedia:
      'Kancing hitung, balok satuan-puluhan-ratusan, kertas lipat pecahan, dan papan nilai tempat.',
    formativeCheck:
      'Siswa memperagakan cara memperoleh jawaban menggunakan alat peraga sebelum menuliskan kalimat matematikanya.',
  },
  {
    focus: 'Numerasi',
    tier: 'Dasar',
    targetDescription: 'Siswa menguasai hitungan prosedural, namun sering keliru pada soal cerita dua langkah atau pembacaan grafik.',
    dailyRoutine:
      'Strategi "Baca-Gambar-Hitung-Cek": siswa menggambar diagram batang (bar model) dari soal cerita sebelum menghitung.',
    teachingMedia:
      'Template Bar Model sederhana, diagram batang data kelas, dan kartu soal cerita kontekstual pasar/kantin sekolah.',
    formativeCheck:
      'Siswa menjelaskan alasan memilih operasi hitung (+, -, ×, ÷) berdasarkan gambar model yang dibuat.',
  },
  {
    focus: 'Numerasi',
    tier: 'Cakap',
    targetDescription: 'Siswa fasih prosedur dan pemodelan; siap dilatih penalaran terbuka dan masalah multi-solusi.',
    dailyRoutine:
      'Tantangan "Satu Masalah, Banyak Cara" atau proyek pengumpulan data kelas dan estimasi anggaran kegiatan.',
    teachingMedia:
      'Kertas berpetak (grid paper), tabel data nyata sekolah, dan soal terbuka tanpa jawaban tunggal.',
    formativeCheck:
      'Siswa mempresentasikan dua strategi penyelesaian berbeda dan membandingkan mana yang lebih efisien.',
  },
];

export const PRETEST_QUESTIONS: QuizQuestion[] = [
  {
    id: 'pre-1',
    domain: 'struktur',
    domainLabel: 'Struktur Data TKA & Rapor Pendidikan',
    focusTag: 'TKA & Rapor',
    prompt:
      'Apa perbedaan fungsi utama antara hasil Tes Kemampuan Akademik (TKA) di tingkat kelas dan Rapor Pendidikan satuan pendidikan bagi seorang guru SD?',
    options: [
      'TKA memetakan capaian kompetensi individu siswa untuk tindak lanjut pembelajaran langsung, sedangkan Rapor Pendidikan memotret mutu sekolah secara menyeluruh untuk Perencanaan Berbasis Data.',
      'TKA hanya digunakan untuk menentukan kelulusan siswa kelas VI, sedangkan Rapor Pendidikan hanya dipakai untuk menilai kinerja pribadi kepala sekolah.',
      'TKA dan Rapor Pendidikan memiliki fungsi yang sama persis, yaitu menggantikan nilai rapor semester siswa.',
      'Rapor Pendidikan berisi nilai per siswa di setiap kelas, sedangkan TKA hanya berisi rata-rata nilai tingkat kabupaten.',
    ],
    correctIndex: 0,
    explanation:
      'TKA bersifat diagnostik di level individu/kelas sehingga guru langsung mengetahui siswa mana yang butuh penguatan pada topik tertentu. Sebaliknya, Rapor Pendidikan menyajikan profil mutu satuan pendidikan (A.1 Literasi, A.2 Numerasi, hingga D.1 Kualitas Pembelajaran) sebagai dasar refleksi dan perbaikan program sekolah.',
  },
  {
    id: 'pre-2',
    domain: 'struktur',
    domainLabel: 'Struktur Data TKA & Rapor Pendidikan',
    focusTag: 'Literasi',
    prompt:
      'Pada kerangka asesmen literasi membaca di SD (baik pada TKA maupun indikator A.1 Rapor Pendidikan), tiga proses kognitif yang diukur secara berjenjang adalah...',
    options: [
      'Menghafal kosakata, menyalin paragraf, dan membaca nyaring secepat mungkin.',
      'Menemukan informasi (akses & temukan), menginterpretasi & memahami, serta mengevaluasi & merefleksi isi teks.',
      'Menulis puisi, mengarang bebas, dan memperbaiki tanda baca.',
      'Membaca suku kata, mengeja kalimat, dan menghafal sinonim kata.',
    ],
    correctIndex: 1,
    explanation:
      'Asesmen literasi modern di SD tidak lagi berhenti pada kelancaran membaca teknis, tetapi mengukur 3 level kognitif: (1) Menemukan informasi tersurat, (2) Menginterpretasi & mengintegrasikan makna tersirat, dan (3) Mengevaluasi serta merefleksi isi teks.',
  },
  {
    id: 'pre-3',
    domain: 'analisis_tka',
    domainLabel: 'Analisis Butir & Pengelompokan TKA',
    focusTag: 'Numerasi',
    scenario:
      'Hasil TKA Numerasi Kelas V menunjukkan: 18 dari 24 siswa mampu menjawab benar soal perkalian 3/4 × 12, tetapi hanya 6 siswa yang benar pada soal cerita: "Ibu memiliki 12 meter pita, 3/4 bagian dipakai menghias kelas. Berapa meter sisa pita Ibu?"',
    prompt:
      'Berdasarkan data analisis butir TKA tersebut, kesimpulan diagnostik yang paling tepat adalah...',
    options: [
      'Siswa kelas V belum hafal perkalian dasar sehingga harus mengulang hafalan tabel perkalian.',
      'Mayoritas siswa menguasai hitungan prosedural, tetapi belum memahami pemodelan soal cerita dan langkah mencari sisa setelah bagian terpakai.',
      'Soal cerita tersebut terlalu sulit untuk jenjang SD dan sebaiknya dihapus dari latihan.',
      'Seluruh siswa harus diberi nilai nol karena tidak teliti membaca soal.',
    ],
    correctIndex: 1,
    explanation:
      'Keberhasilan pada soal prosedural namun gagal pada soal cerita dua langkah menunjukkan hambatan pada literasi numerasi dan pemodelan masalah (menerjemahkan konteks "bagian yang dipakai" lalu mencari "sisa"), bukan pada hafalan perkalian.',
  },
  {
    id: 'pre-4',
    domain: 'analisis_tka',
    domainLabel: 'Analisis Butir & Pengelompokan TKA',
    focusTag: 'TKA & Rapor',
    prompt:
      'Setelah mengolah skor TKA siswa di kelas menjadi 3 kelompok kesiapan belajar (Perlu Intervensi Khusus, Dasar, dan Cakap), langkah paling tepat yang dilakukan guru adalah...',
    options: [
      'Mengumumkan peringkat nilai siswa dari yang tertinggi ke terendah di papan pengumuman kelas.',
      'Memberikan satu paket tugas seragam dengan tingkat kesulitan tinggi agar semua siswa terpacu.',
      'Merancang pembelajaran berdiferensiasi: memberi pendampingan bertahap/alat bantu konkret bagi kelompok Intervensi Khusus dan tantangan penalaran bagi kelompok Cakap.',
      'Memfokuskan waktu mengajar hanya kepada kelompok Cakap agar rata-rata nilai kelas cepat naik.',
    ],
    correctIndex: 2,
    explanation:
      'Tujuan utama analisis hasil TKA adalah pembelajaran berdiferensiasi sesuai tingkat kesiapan murid (Teaching at the Right Level), sehingga setiap kelompok mendapat dukungan atau tantangan yang tepat sasaran.',
  },
  {
    id: 'pre-5',
    domain: 'rapor_pbd',
    domainLabel: 'Siklus IRB Rapor Pendidikan (PBD)',
    focusTag: 'PBD & Strategi',
    prompt:
      'Dalam Perencanaan Berbasis Data (PBD) menggunakan Rapor Pendidikan, urutan langkah analisis yang sistematis adalah...',
    options: [
      'Benahi → Identifikasi → Refleksi',
      'Identifikasi → Refleksi → Benahi',
      'Refleksi → Evaluasi Anggaran → Identifikasi',
      'Pengisian Nilai → Pelaporan → Pengawasan',
    ],
    correctIndex: 1,
    explanation:
      'Siklus PBD terdiri dari 3 tahap berurutan: Identifikasi (memilih indikator prioritas yang masih rendah/turun), Refleksi (menemukan akar masalah misalnya pada kualitas pembelajaran D.1), dan Benahi (menyusun program perbaikan di kelas maupun RKT).',
  },
  {
    id: 'pre-6',
    domain: 'rapor_pbd',
    domainLabel: 'Siklus IRB Rapor Pendidikan (PBD)',
    focusTag: 'Literasi',
    scenario:
      'Rapor Pendidikan SDN Harapan menunjukkan Indikator A.1 Kemampuan Literasi berstatus "Sedang" (68%), namun sub-indikator "Kompetensi Membaca Teks Informasi" berstatus "Kurang" (51%). Sementara pada indikator proses, "D.1.3 Metode Pembelajaran Aktivasi Kognitif" juga rendah.',
    prompt:
      'Bagaimana cara melakukan tahap Refleksi yang tepat dari kondisi Rapor Pendidikan tersebut?',
    options: [
      'Menyimpulkan bahwa minat baca siswa memang rendah karena pengaruh gawai di rumah.',
      'Mengaitkan rendahnya pemahaman teks informasi dengan kurangnya aktivitas membaca bermakna dan pertanyaan pemantik tingkat tinggi saat pembelajaran di kelas.',
      'Mengganti seluruh buku cerita sastra dengan buku latihan soal ujian pilihan ganda.',
      'Menunggu perubahan soal asesmen tahun depan tanpa mengubah praktik mengajar.',
    ],
    correctIndex: 1,
    explanation:
      'Tahap Refleksi menelusuri akar masalah di dalam kontrol sekolah (khususnya dimensi D: Kualitas Pembelajaran & Refleksi Guru), bukan menyalahkan faktor luar. Aktivasi kognitif yang rendah membuat siswa jarang dilatih menafsirkan teks informasi.',
  },
  {
    id: 'pre-7',
    domain: 'strategi_kelas',
    domainLabel: 'Strategi Penguatan Lit-Num di Kelas SD',
    focusTag: 'Numerasi',
    prompt:
      'Saat analisis TKA menunjukkan banyak siswa SD keliru membandingkan pecahan 1/3 dan 1/5 (menganggap 1/5 lebih besar karena angka 5 lebih besar dari 3), strategi penguatan kelas yang paling efektif adalah...',
    options: [
      'Meminta siswa menghafal aturan: "Jika pembilang sama, penyebut lebih besar berarti nilainya lebih kecil" sebanyak 10 kali.',
      'Menggunakan pendekatan Konkret–Piktorial–Abstrak (CPA) dengan melipat dua kertas berukuran sama menjadi 3 dan 5 bagian lalu membandingkan ukuran potongannya.',
      'Langsung memberikan rumus perkalian silang agar siswa cepat menjawab soal pilihan ganda.',
      'Menunda materi pecahan hingga siswa naik ke kelas VI.',
    ],
    correctIndex: 1,
    explanation:
      'Miskonsepsi pecahan pada siswa SD terjadi karena mereka menerapkan logika bilangan cacah secara abstrak. Pendekatan CPA (melipat kertas/batang pecahan secara konkret lalu menggambarnya) membangun pemahaman konsep nilai pecahan secara bermakna.',
  },
  {
    id: 'pre-8',
    domain: 'strategi_kelas',
    domainLabel: 'Strategi Penguatan Lit-Num di Kelas SD',
    focusTag: 'Literasi',
    prompt:
      'Untuk menindaklanjuti rendahnya kemampuan "Mengevaluasi dan Merefleksi Teks Informasi" di kelas IV–VI SD, praktik rutin apa yang paling berdampak?',
    options: [
      'Meminta siswa menyalin isi buku teks IPAS ke buku tulis setiap akhir bab.',
      'Menggunakan pengatur grafis (seperti tabel Fakta–Pendapat atau Peta Konsep) dan pertanyaan terbuka berbasis bukti teks pada lintas mata pelajaran.',
      'Mengadakan lomba membaca cepat 1 menit tanpa pertanyaan pemahaman.',
      'Memberikan tugas rumah menghafal definisi kata-kata sulit di kamus.',
    ],
    correctIndex: 1,
    explanation:
      'Literasi tidak hanya milik mata pelajaran Bahasa Indonesia. Penggunaan pengatur grafis dan pertanyaan terbuka berbasis bukti teks di pelajaran IPAS, PPKn, maupun Matematika melatih siswa mengevaluasi informasi secara aktif.',
  },
];

export const POSTTEST_QUESTIONS: QuizQuestion[] = [
  {
    id: 'post-1',
    domain: 'struktur',
    domainLabel: 'Struktur Data TKA & Rapor Pendidikan',
    focusTag: 'TKA & Rapor',
    prompt:
      'Seorang guru kelas IV ingin mengetahui siswa mana saja yang masih kesulitan memahami konsep nilai tempat ratusan serta membutuhkan media balok Dienes besok pagi. Sumber data manakah yang paling tepat dianalisis terlebih dahulu?',
    options: [
      'Hasil TKA / asesmen diagnostik kelas per butir soal dan per nama siswa, karena memberi informasi rinci kebutuhan belajar individu.',
      'Skor agregat A.2 Kemampuan Numerasi tingkat kabupaten di media berita.',
      'Rekapitulasi jumlah buku perpustakaan sekolah pada Dapodik.',
      'Daftar hadir rapat Komite Sekolah semester lalu.',
    ],
    correctIndex: 0,
    explanation:
      'Untuk keputusan instruksional harian di kelas (siapa butuh apa besok), guru menggunakan data mikro level siswa & butir soal dari TKA/asesmen diagnostik, sementara Rapor Pendidikan memandu perencanaan program tahunan/semester satuan pendidikan.',
  },
  {
    id: 'post-2',
    domain: 'struktur',
    domainLabel: 'Struktur Data TKA & Rapor Pendidikan',
    focusTag: 'Numerasi',
    prompt:
      'Pada pemetaan kompetensi numerasi SD (baik di TKA maupun Rapor Pendidikan A.2), empat domain konten utama yang perlu diseimbangkan dalam pembelajaran adalah...',
    options: [
      'Hafalan rumus, kecepatan berhitung, penulisan angka, dan baris-berbaris.',
      'Bilangan, Aljabar (pola & relasi), Geometri & Pengukuran, serta Data & Ketidakpastian.',
      'Penjumlahan, pengurangan, perkalian, dan pembagian saja.',
      'Menghafal satuan panjang, menggambar kubus, dan menyalin tabel.',
    ],
    correctIndex: 1,
    explanation:
      'Kerangka numerasi SD mencakup 4 domain konten utuh: Bilangan, Aljabar (seperti pola bilangan & persamaan sederhana), Geometri & Pengukuran, serta Data & Ketidakpastian, yang semuanya dapat dilatih pada level mengetahui, menerapkan, hingga menalar.',
  },
  {
    id: 'post-3',
    domain: 'analisis_tka',
    domainLabel: 'Analisis Butir & Pengelompokan TKA',
    focusTag: 'Literasi',
    scenario:
      'Saat menganalisis hasil TKA Literasi kelas V untuk soal: "Berdasarkan poster hemat air, mengapa kita perlu menutup keran saat menyabuni tangan?", 15 siswa memilih pengecoh B ("Karena air keran berwarna jernih") yang hanya menyebut fakta dari kalimat pertama tanpa menjawab alasan.',
    prompt:
      'Temuan analisis pengecoh tersebut menunjukkan bahwa 15 siswa tersebut perlu dikuatkan pada kompetensi...',
    options: [
      'Pengenalan huruf kapital di awal kalimat.',
      'Menginterpretasi hubungan sebab-akibat dan memastikan jawaban relevan dengan pertanyaan ("mengapa"), bukan sekadar mencocokkan kata yang muncul di teks.',
      'Kecepatan membaca nyaring dengan intonasi yang lantang.',
      'Kemampuan menulis karangan narasi fiksi.',
    ],
    correctIndex: 1,
    explanation:
      'Banyak siswa SD memilih jawaban pengecoh karena sekadar melihat kata yang sama ("air keran") pada teks (pencocokan kata permukaan). Guru perlu melatih pemahaman makna hubungan sebab-akibat pada level interpretasi.',
  },
  {
    id: 'post-4',
    domain: 'analisis_tka',
    domainLabel: 'Analisis Butir & Pengelompokan TKA',
    focusTag: 'TKA & Rapor',
    scenario:
      'Dari 25 siswa kelas IV, hasil TKA menunjukkan: 5 siswa mendapat skor 40–52 (kesulitan menemukan ide pokok & operasi dasar), 13 siswa mendapat skor 60–74 (lancar prosedur namun ragu pada soal cerita/infografis), dan 7 siswa mendapat skor 80–92.',
    prompt:
      'Tindak lanjut pengelompokan belajar yang paling akurat berdasarkan data TKA tersebut adalah...',
    options: [
      'Memindahkan 5 siswa berskor rendah ke kelas III agar tidak menghambat teman lainnya.',
      'Membagi 3 kelompok: Intervensi Khusus (5 siswa) didampingi intensif dengan media konkret/teks pendek; Dasar (13 siswa) dilatih pemodelan bar model & pengatur grafis; Cakap (7 siswa) diberi tantangan penalaran terbuka.',
      'Memberikan soal pengayaan olimpiade kepada seluruh 25 siswa secara serentak.',
      'Menghapus sesi literasi pagi dan menggantinya dengan latihan pilihan ganda setiap hari.',
    ],
    correctIndex: 1,
    explanation:
      'Pembagian tiga lapis berdasarkan profil skor dan hambatan spesifik memastikan 5 siswa Intervensi Khusus tidak tertinggal, 13 siswa Dasar naik ke level aplikasi/penalaran, dan 7 siswa Cakap tetap tertantang.',
  },
  {
    id: 'post-5',
    domain: 'rapor_pbd',
    domainLabel: 'Siklus IRB Rapor Pendidikan (PBD)',
    focusTag: 'PBD & Strategi',
    scenario:
      'Pada Rapor Pendidikan SD Mentari, A.2 Kemampuan Numerasi berstatus "Kurang" (49%), khususnya domain Geometri & Pengukuran (43%). Ketika ditelusuri, indikator D.2 Refleksi atas Praktik Mengajar Guru juga berada pada kategori rendah.',
    prompt:
      'Manakah rangkaian aksi "Benahi" di tingkat sekolah & Komunitas Belajar (Kombel) yang paling selaras dengan akar masalah D.2 dan A.2 Geometri tersebut?',
    options: [
      'Membeli spanduk bertuliskan "Ayo Cintai Matematika" untuk dipasang di gerbang sekolah.',
      'Mengaktifkan Kombel guru untuk melakukan bedah modul ajar Geometri berbasis praktik pengukuran benda nyata di kelas dan saling mengobservasi praktik mengajar (peer reflection).',
      'Menambah jam les malam berisi hafalan rumus keliling dan luas bangun datar.',
      'Mengganti seluruh soal ujian sekolah menjadi pilihan benar-salah.',
    ],
    correctIndex: 1,
    explanation:
      'Karena akar masalah berada pada D.2 (Refleksi Praktik Mengajar) dan A.2 (Geometri), langkah Benahi yang tepat menyasar penguatan kapasitas guru melalui Kombel, praktik terbuka/observasi sejawat, dan perbaikan desain pembelajaran geometri kontekstual.',
  },
  {
    id: 'post-6',
    domain: 'rapor_pbd',
    domainLabel: 'Siklus IRB Rapor Pendidikan (PBD)',
    focusTag: 'PBD & Strategi',
    prompt:
      'Mengapa dalam siklus PBD guru tidak boleh langsung melompat dari "Identifikasi skor Rapor Pendidikan rendah" ke "Membeli buku latihan soal", tanpa melewati tahap "Refleksi"?',
    options: [
      'Karena buku latihan soal tidak boleh disimpan di ruang guru.',
      'Karena tanpa Refleksi akar masalah (seperti meninjau kualitas pembelajaran D.1 atau kompetensi guru D.2), program Benahi berisiko salah sasaran dan tidak mengubah cara mengajar di kelas.',
      'Karena tahap Refleksi hanya dilakukan oleh pengawas dinas pendidikan.',
      'Karena Rapor Pendidikan selalu berubah otomatis setiap minggu.',
    ],
    correctIndex: 1,
    explanation:
      'Refleksi menghubungkan "apa yang lemah" (Output A.1/A.2) dengan "mengapa itu terjadi di proses pembelajaran" (Dimensi D). Tanpa refleksi akar masalah, pengadaan barang atau latihan soal berulang tidak memperbaiki proses belajar murid.',
  },
  {
    id: 'post-7',
    domain: 'strategi_kelas',
    domainLabel: 'Strategi Penguatan Lit-Num di Kelas SD',
    focusTag: 'Numerasi',
    prompt:
      'Rapor Pendidikan sekolah menunjukkan domain "Data & Ketidakpastian" pada numerasi SD masih rendah. Aktivitas kelas manakah yang paling efektif menguatkan domain ini pada siswa kelas V?',
    options: [
      'Menyuruh siswa menyalin satu tabel angka dari papan tulis tanpa membahas maknanya.',
      'Mengajak siswa melakukan survei kecil di kelas (misal waktu tidur atau jenis jajanan sehat), menyajikannya dalam diagram batang berskala, lalu membandingkan selisih dan kesimpulannya.',
      'Memberikan 30 soal penjumlahan bersusun tiga angka setiap hari.',
      'Meminta siswa menghafal istilah "mean, median, modus" tanpa contoh kasus.',
    ],
    correctIndex: 1,
    explanation:
      'Domain Data & Ketidakpastian menjadi bermakna di SD saat siswa terlibat langsung mengumpulkan data nyata, menentukan skala grafik, dan menarik kesimpulan komparatif dari data tersebut.',
  },
  {
    id: 'post-8',
    domain: 'strategi_kelas',
    domainLabel: 'Strategi Penguatan Lit-Num di Kelas SD',
    focusTag: 'Literasi',
    prompt:
      'Dalam rangka penguatan literasi berkelanjutan setelah menganalisis hasil TKA dan Rapor Pendidikan, bukti tindak lanjut konkret apa yang paling bernilai untuk dibagikan guru kepada Kepala Sekolah atau Komunitas Belajar?',
    options: [
      'Foto sampul depan buku paket Bahasa Indonesia yang masih baru.',
      'Ringkasan perbandingan hasil belajar (Pretest vs Post-Test), pemetaan kelompok kesiapan siswa, serta rencana aksi penerapan strategi literasi-numerasi di RPP/Modul Ajar.',
      'Daftar siswa yang datang terlambat selama satu bulan.',
      'Kliping berita umum yang tidak berkaitan dengan kompetensi kelas.',
    ],
    correctIndex: 1,
    explanation:
      'Kepala Sekolah dan Komunitas Belajar membutuhkan bukti belajar yang menunjukkan peningkatan pemahaman guru (Pretest vs Post-Test) serta rencana aksi nyata berbasis data untuk perbaikan pembelajaran di kelas.',
  },
];
