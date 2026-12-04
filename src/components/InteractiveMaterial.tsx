import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  ChevronRight,
  Layers,
  SlidersHorizontal,
  Target,
  Users,
} from 'lucide-react';
import {
  SAMPLE_RAPOR_DATA,
  SAMPLE_TKA_STUDENTS,
  STRATEGY_PLAYBOOK,
} from '../data/learningContent';
import { SectionId, StudentTkaRecord } from '../types/learning';

interface InteractiveMaterialProps {
  completedModules: number[];
  onToggleModuleComplete: (moduleId: number) => void;
  onNavigate: (section: SectionId) => void;
}

const MODULES = [
  { id: 1, short: '01. Peta TKA & Rapor', title: 'Memahami Struktur Data TKA & Rapor Pendidikan' },
  { id: 2, short: '02. Simulasi TKA Kelas', title: 'Proses Analisis Butir & Pengelompokan TKA' },
  { id: 3, short: '03. Siklus IRB Rapor', title: 'Bedah Rapor Pendidikan: Identifikasi–Refleksi–Benahi' },
  { id: 4, short: '04. Strategi Lit-Num SD', title: 'Rencana Penguatan Literasi & Numerasi di Kelas' },
];

type TkaMetricKey =
  | 'overallScore'
  | 'literasiInformasi'
  | 'literasiSastra'
  | 'numerasiBilangan'
  | 'numerasiGeometriData';

const METRIC_LABELS: Record<TkaMetricKey, string> = {
  overallScore: 'Skor Gabungan TKA',
  literasiInformasi: 'Literasi: Teks Informasi',
  literasiSastra: 'Literasi: Teks Sastra',
  numerasiBilangan: 'Numerasi: Bilangan',
  numerasiGeometriData: 'Numerasi: Geometri & Data',
};

const COGNITIVE_SAMPLES = {
  literasi: [
    {
      level: 'Level 1 · Menemukan Informasi (Akses & Temukan)',
      skill: 'Mengidentifikasi fakta tersurat pada teks informasi atau cerita.',
      sample: 'Contoh SD: "Berapa liter air yang dibutuhkan tanaman cabai setiap pagi menurut tabel perawatan?"',
    },
    {
      level: 'Level 2 · Menginterpretasi & Memahami',
      skill: 'Menghubungkan ide antarparagraf, memahami sebab-akibat, atau menyimpulkan pesan tersirat.',
      sample: 'Contoh SD: "Mengapa tokoh Rani memilih mengembalikan dompet tersebut meskipun ia sedang membutuhkan buku baru?"',
    },
    {
      level: 'Level 3 · Mengevaluasi & Merefleksi',
      skill: 'Menilai kelayakan isi teks, membedakan fakta dan opini, serta mengaitkan dengan pengalaman nyata.',
      sample: 'Contoh SD: "Apakah poster ajakan hemat listrik tersebut sudah cukup jelas bagi siswa kelas IV? Jelaskan alasanmu dengan bukti gambar!"',
    },
  ],
  numerasi: [
    {
      level: 'Level 1 · Mengetahui (Knowing)',
      skill: 'Mengingat fakta, konsep dasar, prosedur hitung, dan pembacaan nilai tempat/satuan.',
      sample: 'Contoh SD: "Tentukan hasil dari 3/4 + 1/2 atau baca nilai skala pada termometer kelas."',
    },
    {
      level: 'Level 2 · Menerapkan (Applying)',
      skill: 'Memilih strategi matematika untuk menyelesaikan soal cerita kontekstual dua langkah.',
      sample: 'Contoh SD: "Panjang kebun sekolah 8 m dan lebarnya 5 m. Jika sekelilingnya dipasang pagar berjarak tiap 2 m, berapa tiang yang diperlukan?"',
    },
    {
      level: 'Level 3 · Menalar (Reasoning)',
      skill: 'Menganalisis pola, menjustifikasi alasan matematis, dan mengevaluasi klaim berbasis data.',
      sample: 'Contoh SD: "Andi berkata luas bangun A pasti lebih besar karena kelilingnya lebih panjang. Buktikan benar atau salah dengan ukuran persegi panjang!"',
    },
  ],
};

function getStatusDisplay(category: 'Kurang' | 'Sedang' | 'Baik') {
  if (category === 'Baik') {
    return {
      className: 'text-emerald-700 bg-emerald-50 border-emerald-200',
      label: 'Baik',
      Icon: CheckCircle2,
    };
  }
  if (category === 'Sedang') {
    return {
      className: 'text-amber-700 bg-amber-50 border-amber-200',
      label: 'Sedang',
      Icon: SlidersHorizontal,
    };
  }
  return {
    className: 'text-red-700 bg-red-50 border-red-200',
    label: 'Kurang',
    Icon: AlertTriangle,
  };
}

export const InteractiveMaterial: React.FC<InteractiveMaterialProps> = ({
  completedModules,
  onToggleModuleComplete,
  onNavigate,
}) => {
  const [activeModule, setActiveModule] = useState<number>(1);

  // Module 1 state
  const [comparisonFocus, setComparisonFocus] = useState<'tka' | 'rapor'>('tka');
  const [cognitiveDomain, setCognitiveDomain] = useState<'literasi' | 'numerasi'>('literasi');

  // Module 2 state (TKA Simulator)
  const [selectedMetric, setSelectedMetric] = useState<TkaMetricKey>('overallScore');
  const [cakapThreshold, setCakapThreshold] = useState<number>(75);
  const [intervensiThreshold, setIntervensiThreshold] = useState<number>(55);
  const [selectedStudent, setSelectedStudent] = useState<StudentTkaRecord>(
    SAMPLE_TKA_STUDENTS[1]
  );

  // Module 3 state (Rapor Pendidikan IRB)
  const [selectedRaporIdx, setSelectedRaporIdx] = useState<number>(0);
  const [selectedSubIdx, setSelectedSubIdx] = useState<number>(0);
  const [checkedBenahi, setCheckedBenahi] = useState<Record<string, boolean>>({});

  // Module 4 state (Strategy Playbook)
  const [strategyFocus, setStrategyFocus] = useState<'Literasi' | 'Numerasi'>('Literasi');
  const [strategyTier, setStrategyTier] = useState<
    'Intervensi Khusus' | 'Dasar' | 'Cakap'
  >('Intervensi Khusus');

  const currentModuleInfo = MODULES.find((m) => m.id === activeModule)!;
  const isCurrentCompleted = completedModules.includes(activeModule);

  const groupedStudents = useMemo(() => {
    const intervensi: StudentTkaRecord[] = [];
    const dasar: StudentTkaRecord[] = [];
    const cakap: StudentTkaRecord[] = [];

    for (const s of SAMPLE_TKA_STUDENTS) {
      const val = s[selectedMetric];
      if (val < intervensiThreshold) {
        intervensi.push(s);
      } else if (val < cakapThreshold) {
        dasar.push(s);
      } else {
        cakap.push(s);
      }
    }
    return { intervensi, dasar, cakap };
  }, [selectedMetric, cakapThreshold, intervensiThreshold]);

  const activeRapor = SAMPLE_RAPOR_DATA[selectedRaporIdx];
  const activeSubIndicator =
    activeRapor.subIndicators[selectedSubIdx] ?? activeRapor.subIndicators[0];

  const activeStrategy = STRATEGY_PLAYBOOK.find(
    (s) => s.focus === strategyFocus && s.tier === strategyTier
  )!;

  return (
    <div className="space-y-6">
      {/* Header & Module Switcher */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <p className="text-xs sm:text-sm text-slate-500">
              Materi Interaktif · Analisis TKA & Rapor Pendidikan SD · {completedModules.length}/4 Modul Selesai
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-display font-bold text-slate-900">
              {currentModuleInfo.title}
            </h1>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onToggleModuleComplete(activeModule)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isCurrentCompleted
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>{isCurrentCompleted ? 'Modul Selesai' : 'Tandai Selesai'}</span>
            </button>
          </div>
        </div>

        {/* Module Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Daftar modul materi"
          className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 p-1.5 bg-slate-100 rounded-lg"
        >
          {MODULES.map((mod) => {
            const active = mod.id === activeModule;
            const done = completedModules.includes(mod.id);
            return (
              <button
                key={mod.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveModule(mod.id)}
                className={`px-3.5 py-2.5 text-left rounded-md text-xs sm:text-sm font-medium transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                  active
                    ? 'bg-white text-blue-700 font-semibold shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span className="truncate">{mod.short}</span>
                {done && (
                  <Check
                    className="w-4 h-4 text-emerald-600 shrink-0"
                    aria-label="Selesai"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* MODUL 1: PETA KONSEP TKA & RAPOR PENDIDIKAN */}
      {activeModule === 1 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Stage: Dual-Lens Comparison */}
          <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200 p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-display font-bold text-slate-900">
                1. Dua Sumber Data Utama Guru SD
              </h2>
              <div className="inline-flex p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => setComparisonFocus('tka')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    comparisonFocus === 'tka'
                      ? 'bg-white text-blue-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Data TKA Kelas
                </button>
                <button
                  type="button"
                  onClick={() => setComparisonFocus('rapor')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    comparisonFocus === 'rapor'
                      ? 'bg-white text-blue-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Rapor Pendidikan
                </button>
              </div>
            </div>

            {comparisonFocus === 'tka' ? (
              <div className="p-5 rounded-lg bg-slate-50 border border-slate-200 space-y-4">
                <div className="flex items-center gap-2 text-blue-700 font-semibold text-sm">
                  <Users className="w-4 h-4" aria-hidden="true" />
                  <span>Tes Kemampuan Akademik (TKA) · Level Mikro / Kelas</span>
                </div>
                <dl className="space-y-3 text-sm">
                  <div>
                    <dt className="font-semibold text-slate-900">Fokus Data</dt>
                    <dd className="text-slate-600 mt-0.5">
                      Menampilkan skor per individu siswa, rincian jawaban benar/salah tiap butir soal, dan pola pengecoh yang dipilih siswa di kelas Anda.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-900">Waktu & Siklus Analisis</dt>
                    <dd className="text-slate-600 mt-0.5">
                      Dianalisis segera setelah asesmen awal/tengah semester agar intervensi belajar berjalan cepat.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-900">Keluaran Bagi Guru SD</dt>
                    <dd className="text-slate-600 mt-0.5">
                      Peta kelompok kesiapan belajar (Intervensi Khusus, Dasar, Cakap) untuk pembelajaran berdiferensiasi harian.
                    </dd>
                  </div>
                </dl>
              </div>
            ) : (
              <div className="p-5 rounded-lg bg-slate-50 border border-slate-200 space-y-4">
                <div className="flex items-center gap-2 text-blue-700 font-semibold text-sm">
                  <Layers className="w-4 h-4" aria-hidden="true" />
                  <span>Rapor Pendidikan · Level Makro / Satuan Pendidikan</span>
                </div>
                <dl className="space-y-3 text-sm">
                  <div>
                    <dt className="font-semibold text-slate-900">Fokus Data</dt>
                    <dd className="text-slate-600 mt-0.5">
                      Memotret capaian mutu sekolah (Indikator A.1 Literasi & A.2 Numerasi) beserta indikator proses pembelajaran (Dimensi D.1, D.2) dari hasil Asesmen Nasional.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-900">Waktu & Siklus Analisis</dt>
                    <dd className="text-slate-600 mt-0.5">
                      Dianalisis tahunan melalui Perencanaan Berbasis Data (PBD) dengan siklus Identifikasi – Refleksi – Benahi.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-900">Keluaran Bagi Guru SD</dt>
                    <dd className="text-slate-600 mt-0.5">
                      Penyelarasan program Komunitas Belajar (Kombel), RKT sekolah, dan fokus penguatan domain terlemah di seluruh kelas.
                    </dd>
                  </div>
                </dl>
              </div>
            )}

            <div className="p-4 rounded-lg border border-slate-200 bg-white">
              <p className="text-xs font-semibold text-slate-800">
                Prinsip Kunci Sinergi Data
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Rapor Pendidikan memberi tahu <strong className="text-slate-900">arah prioritas sekolah</strong> (misalnya: Teks Informasi & Geometri perlu dibenahi), sedangkan TKA memberi tahu <strong className="text-slate-900">siapa siswa di kelas Anda</strong> yang membutuhkan pendampingan pada topik tersebut.
              </p>
            </div>
          </div>

          {/* Right Stage: Anatomi Domain & Level Kognitif */}
          <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200 p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-display font-bold text-slate-900">
                2. Anatomi Level Kognitif SD
              </h2>
              <div className="inline-flex p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => setCognitiveDomain('literasi')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    cognitiveDomain === 'literasi'
                      ? 'bg-white text-blue-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Literasi (A.1)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCognitiveDomain('numerasi')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    cognitiveDomain === 'numerasi'
                      ? 'bg-white text-blue-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Numerasi (A.2)</span>
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {COGNITIVE_SAMPLES[cognitiveDomain].map((item) => (
                <div
                  key={item.level}
                  className="p-4 rounded-lg border border-slate-200 bg-slate-50/60"
                >
                  <h3 className="text-sm font-semibold text-slate-900">
                    {item.level}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{item.skill}</p>
                  <p className="mt-2 text-xs text-slate-700 bg-white px-3 py-2 rounded border border-slate-200">
                    {item.sample}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODUL 2: SIMULASI ANALISIS HASIL TKA KELAS */}
      {activeModule === 2 && (
        <div className="space-y-6">
          {/* Interactive Controls Bar */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-5">
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Pilih Domain TKA untuk Dianalisis (12 Siswa Sampel Kelas V)
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {(Object.keys(METRIC_LABELS) as TkaMetricKey[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedMetric(key)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                        selectedMetric === key
                          ? 'bg-blue-700 text-white border-blue-700'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {METRIC_LABELS[key]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-3">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1.5">
                  <label htmlFor="slider-intervensi">Batas Intervensi Khusus</label>
                  <span className="font-mono tabular-nums text-red-700">
                    &lt; {intervensiThreshold} poin
                  </span>
                </div>
                <input
                  id="slider-intervensi"
                  type="range"
                  min={40}
                  max={65}
                  step={5}
                  value={intervensiThreshold}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setIntervensiThreshold(val);
                    if (val >= cakapThreshold) setCakapThreshold(val + 10);
                  }}
                  className="w-full accent-blue-700 cursor-pointer"
                />
              </div>

              <div className="lg:col-span-4">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1.5">
                  <label htmlFor="slider-cakap">Batas Minimal Kelompok Cakap</label>
                  <span className="font-mono tabular-nums text-emerald-700">
                    &ge; {cakapThreshold} poin
                  </span>
                </div>
                <input
                  id="slider-cakap"
                  type="range"
                  min={Math.max(65, intervensiThreshold + 10)}
                  max={85}
                  step={5}
                  value={cakapThreshold}
                  onChange={(e) => setCakapThreshold(Number(e.target.value))}
                  className="w-full accent-blue-700 cursor-pointer"
                />
              </div>
            </div>

            {/* Live Grouping Strip */}
            <div className="mt-6 pt-5 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-red-50/70 border border-red-200">
                <div className="flex items-center justify-between text-xs font-semibold text-red-800">
                  <span className="inline-flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                    Perlu Intervensi Khusus (&lt; {intervensiThreshold})
                  </span>
                  <span className="font-mono tabular-nums">
                    {groupedStudents.intervensi.length} siswa
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-red-900/80">
                  {groupedStudents.intervensi.map((s) => s.name.split(' ')[0]).join(', ') || 'Tidak ada siswa'}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-amber-50/70 border border-amber-200">
                <div className="flex items-center justify-between text-xs font-semibold text-amber-800">
                  <span className="inline-flex items-center gap-1.5">
                    <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                    Kelompok Dasar ({intervensiThreshold}–{cakapThreshold - 1})
                  </span>
                  <span className="font-mono tabular-nums">
                    {groupedStudents.dasar.length} siswa
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-amber-900/80">
                  {groupedStudents.dasar.map((s) => s.name.split(' ')[0]).join(', ') || 'Tidak ada siswa'}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-emerald-50/70 border border-emerald-200">
                <div className="flex items-center justify-between text-xs font-semibold text-emerald-800">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Kelompok Cakap (&ge; {cakapThreshold})
                  </span>
                  <span className="font-mono tabular-nums">
                    {groupedStudents.cakap.length} siswa
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-emerald-900/80">
                  {groupedStudents.cakap.map((s) => s.name.split(' ')[0]).join(', ') || 'Tidak ada siswa'}
                </p>
              </div>
            </div>
          </div>

          {/* Two-Zone Table + Student Diagnostic Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
                <h2 className="text-base font-display font-bold text-slate-900">
                  Daftar Skor TKA Siswa ({METRIC_LABELS[selectedMetric]})
                </h2>
                <span className="text-xs text-slate-500">
                  Klik nama siswa untuk bedah diagnostik
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                    <tr>
                      <th className="py-3 px-4 font-semibold">Nama Siswa</th>
                      <th className="py-3 px-3 font-semibold text-right">Lit. Info</th>
                      <th className="py-3 px-3 font-semibold text-right">Num. Geo</th>
                      <th className="py-3 px-4 font-semibold text-right">Skor Aktif</th>
                      <th className="py-3 px-4 font-semibold">Kelompok</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {SAMPLE_TKA_STUDENTS.map((student) => {
                      const val = student[selectedMetric];
                      const isSelected = selectedStudent.id === student.id;
                      const tier =
                        val < intervensiThreshold
                          ? 'Intervensi Khusus'
                          : val < cakapThreshold
                          ? 'Dasar'
                          : 'Cakap';

                      return (
                        <tr
                          key={student.id}
                          onClick={() => setSelectedStudent(student)}
                          className={`cursor-pointer transition-colors ${
                            isSelected ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                          }`}
                        >
                          <td className="py-2.5 px-4 font-medium text-slate-900">
                            {student.name}
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-600">
                            {student.literasiInformasi}
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-600">
                            {student.numerasiGeometriData}
                          </td>
                          <td className="py-2.5 px-4 text-right font-mono tabular-nums font-semibold text-slate-900">
                            {val}
                          </td>
                          <td className="py-2.5 px-4 text-xs font-semibold">
                            <span
                              className={
                                tier === 'Cakap'
                                  ? 'text-emerald-700'
                                  : tier === 'Dasar'
                                  ? 'text-amber-700'
                                  : 'text-red-700'
                              }
                            >
                              {tier}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right: Selected Student Diagnostic Deck */}
            <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-slate-500">Profil Diagnostik Individu</p>
                  <h3 className="text-xl font-display font-bold text-slate-900 mt-0.5">
                    {selectedStudent.name}
                  </h3>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-500">Skor Gabungan</p>
                  <p className="text-2xl font-mono font-bold tabular-nums text-blue-700">
                    {selectedStudent.overallScore}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  { label: 'Literasi · Teks Informasi', score: selectedStudent.literasiInformasi },
                  { label: 'Literasi · Teks Sastra', score: selectedStudent.literasiSastra },
                  { label: 'Numerasi · Bilangan', score: selectedStudent.numerasiBilangan },
                  { label: 'Numerasi · Geometri & Data', score: selectedStudent.numerasiGeometriData },
                ].map((bar) => (
                  <div key={bar.label}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-medium text-slate-700">{bar.label}</span>
                      <span className="font-mono tabular-nums font-semibold text-slate-900">
                        {bar.score}/100
                      </span>
                    </div>
                    <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          bar.score >= cakapThreshold
                            ? 'bg-emerald-600'
                            : bar.score >= intervensiThreshold
                            ? 'bg-amber-500'
                            : 'bg-red-600'
                        }`}
                        style={{ width: `${bar.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
                <p className="text-xs font-semibold text-slate-800">
                  Temuan Pola Kesalahan Butir Soal
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {selectedStudent.commonError}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-blue-50/60 border border-blue-200 space-y-1.5">
                <p className="text-xs font-semibold text-blue-900">
                  Rekomendasi Tindak Lanjut Guru
                </p>
                <p className="text-sm text-blue-950/85 leading-relaxed">
                  {selectedStudent.overallScore < intervensiThreshold
                    ? 'Masukkan ke kelompok Intervensi Khusus: beri pendampingan 15 menit dengan teks pendek bergambar dan alat peraga konkret sebelum tugas mandiri.'
                    : selectedStudent.overallScore < cakapThreshold
                    ? 'Masukkan ke kelompok Dasar: latih pemodelan soal cerita (bar model) dan penggunaan pengatur grafis saat membaca teks informasi.'
                    : 'Masukkan ke kelompok Cakap: berikan tantangan proyek literasi data atau soal penalaran terbuka lintas mata pelajaran.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODUL 3: SIMULASI SIKLUS IRB RAPOR PENDIDIKAN */}
      {activeModule === 3 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Rapor Scorecard */}
          <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 space-y-5">
            <div>
              <h2 className="text-lg font-display font-bold text-slate-900">
                1. Identifikasi Indikator Rapor Pendidikan
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Pilih indikator prioritas (A.1 / A.2) lalu klik sub-indikator yang masih berstatus Kurang atau Sedang.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {SAMPLE_RAPOR_DATA.map((ind, idx) => {
                const active = idx === selectedRaporIdx;
                const delta = (ind.score2026 - ind.score2025).toFixed(1);
                return (
                  <button
                    key={ind.code}
                    type="button"
                    onClick={() => {
                      setSelectedRaporIdx(idx);
                      setSelectedSubIdx(0);
                    }}
                    className={`p-3.5 rounded-lg border text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-blue-600 bg-blue-50/60'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <p className="text-xs font-mono text-slate-500">{ind.code}</p>
                    <p className="text-sm font-semibold text-slate-900 mt-0.5">
                      {ind.title}
                    </p>
                    <div className="mt-2 flex items-baseline justify-between">
                      <span className="text-lg font-mono font-bold tabular-nums text-slate-900">
                        {ind.score2026}%
                      </span>
                      <span className="text-xs font-mono tabular-nums text-emerald-700">
                        +{delta}%
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="space-y-2.5 pt-2 border-t border-slate-200">
              <p className="text-xs font-semibold text-slate-700">
                Sub-Indikator {activeRapor.code} ({activeRapor.title})
              </p>
              {activeRapor.subIndicators.map((sub, idx) => {
                const selected = idx === selectedSubIdx;
                const status = getStatusDisplay(sub.category);
                const StatusIcon = status.Icon;
                return (
                  <button
                    key={sub.code}
                    type="button"
                    onClick={() => setSelectedSubIdx(idx)}
                    className={`w-full p-3.5 rounded-lg border text-left transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                      selected
                        ? 'border-blue-600 bg-blue-50/50'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-mono text-slate-500">{sub.code}</p>
                      <p className="text-sm font-medium text-slate-900 mt-0.5">
                        {sub.label}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-mono font-bold tabular-nums text-slate-900">
                        {sub.score}%
                      </p>
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold mt-0.5 ${
                          sub.category === 'Baik'
                            ? 'text-emerald-700'
                            : sub.category === 'Sedang'
                            ? 'text-amber-700'
                            : 'text-red-700'
                        }`}
                      >
                        <StatusIcon className="w-3 h-3" aria-hidden="true" />
                        {status.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: 3-Step IRB Flow */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 space-y-6">
            <div>
              <p className="text-xs font-mono text-slate-500">
                Simulasi Alur PBD · {activeSubIndicator.code}
              </p>
              <h2 className="text-xl font-display font-bold text-slate-900 mt-1">
                {activeSubIndicator.label}
              </h2>
            </div>

            {/* Step 1: Identifikasi */}
            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
              <p className="text-xs font-semibold text-blue-700">
                Langkah 1 · Identifikasi Masalah
              </p>
              <p className="mt-1.5 text-sm text-slate-700">
                Capaian sub-indikator <strong className="text-slate-900">{activeSubIndicator.code}</strong> berada pada angka{' '}
                <span className="font-mono font-semibold tabular-nums">
                  {activeSubIndicator.score}%
                </span>{' '}
                (Kategori: <strong className="text-slate-900">{activeSubIndicator.category}</strong>).
              </p>
            </div>

            {/* Step 2: Refleksi */}
            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold text-blue-700">
                  Langkah 2 · Refleksi Akar Masalah (Dimensi Proses Pembelajaran)
                </p>
                <span className="text-xs font-mono text-slate-600 tabular-nums">
                  {activeSubIndicator.rootCauseCode}: {activeSubIndicator.rootCauseScore}%
                </span>
              </div>
              <p className="text-sm font-semibold text-slate-900">
                Akar Masalah: {activeSubIndicator.rootCauseLabel}
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                {activeSubIndicator.reflectionNote}
              </p>
            </div>

            {/* Step 3: Benahi */}
            <div className="p-4 rounded-lg bg-white border border-slate-200 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-blue-700">
                  Langkah 3 · Benahi (Pilih Aksi Nyata untuk Kelas & RKT Sekolah)
                </p>
                <Target className="w-4 h-4 text-blue-700" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                {activeSubIndicator.benahiActions.map((action, idx) => {
                  const key = `${activeSubIndicator.code}-${idx}`;
                  const checked = !!checkedBenahi[key];
                  return (
                    <label
                      key={key}
                      className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                        checked
                          ? 'bg-emerald-50/70 border-emerald-200'
                          : 'bg-slate-50/60 border-slate-200 hover:bg-slate-100/70'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          setCheckedBenahi((prev) => ({
                            ...prev,
                            [key]: !prev[key],
                          }))
                        }
                        className="mt-1 h-4 w-4 accent-emerald-700 rounded cursor-pointer shrink-0"
                      />
                      <span className="text-sm text-slate-800 leading-relaxed">
                        {action}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODUL 4: STRATEGI PENGUATAN LITERASI & NUMERASI DI KELAS SD */}
      {activeModule === 4 && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200">
            <div>
              <h2 className="text-lg font-display font-bold text-slate-900">
                Panduan Strategi Penguatan Kelas SD Berdasarkan Kelompok Siswa
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Pilih fokus kompetensi dan kelompok kesiapan hasil TKA untuk melihat rutinitas harian, media ajar, dan cek formatif yang siap dipraktikkan.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex p-1 bg-slate-100 rounded-lg">
                {(['Literasi', 'Numerasi'] as const).map((focus) => (
                  <button
                    key={focus}
                    type="button"
                    onClick={() => setStrategyFocus(focus)}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      strategyFocus === focus
                        ? 'bg-white text-blue-700 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {focus}
                  </button>
                ))}
              </div>

              <div className="inline-flex p-1 bg-slate-100 rounded-lg">
                {(['Intervensi Khusus', 'Dasar', 'Cakap'] as const).map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setStrategyTier(tier)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      strategyTier === tier
                        ? 'bg-white text-blue-700 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-5 rounded-lg bg-slate-50 border border-slate-200">
              <p className="text-xs font-semibold text-slate-500">
                Karakteristik Kelompok ({strategyFocus} · {strategyTier})
              </p>
              <p className="mt-2 text-base font-medium text-slate-900 leading-relaxed">
                {activeStrategy.targetDescription}
              </p>
            </div>

            <div className="p-5 rounded-lg bg-slate-50 border border-slate-200">
              <p className="text-xs font-semibold text-slate-500">
                Rutinitas Pembelajaran Harian (15 Menit)
              </p>
              <p className="mt-2 text-base font-medium text-slate-900 leading-relaxed">
                {activeStrategy.dailyRoutine}
              </p>
            </div>

            <div className="p-5 rounded-lg bg-white border border-slate-200">
              <p className="text-xs font-semibold text-blue-700">
                Media & Bahan Ajar Konkret SD
              </p>
              <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                {activeStrategy.teachingMedia}
              </p>
            </div>

            <div className="p-5 rounded-lg bg-white border border-slate-200">
              <p className="text-xs font-semibold text-emerald-700">
                Asesmen Formatif Cepat (Exit Ticket)
              </p>
              <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                {activeStrategy.formativeCheck}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Footer Navigation Between Modules & Post-Test */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {activeModule > 1 && (
            <button
              type="button"
              onClick={() => setActiveModule((prev) => prev - 1)}
              className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
            >
              Modul Sebelumnya
            </button>
          )}
          {activeModule < 4 && (
            <button
              type="button"
              onClick={() => {
                if (!completedModules.includes(activeModule)) {
                  onToggleModuleComplete(activeModule);
                }
                setActiveModule((prev) => prev + 1);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
            >
              <span>Lanjut Modul Berikutnya</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            if (!completedModules.includes(activeModule)) {
              onToggleModuleComplete(activeModule);
            }
            onNavigate('posttest');
          }}
          className="inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer"
        >
          <span>Selesai Belajar · Kerjakan Post-Test</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
