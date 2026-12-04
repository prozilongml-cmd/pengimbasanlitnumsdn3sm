import React, { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Check,
  FileSpreadsheet,
} from 'lucide-react';
import { SectionId, TeacherProfile, TestAttempt } from '../types/learning';
import { buildDirectLink, copyTextToClipboard } from '../utils/storageAndLinks';
import heroIllustration from '../assets/images/hero_analisis_rapor_sd_1796393047789.jpg';

interface HeroOverviewProps {
  profile: TeacherProfile;
  onUpdateProfile: (profile: TeacherProfile) => void;
  pretest: TestAttempt | null;
  posttest: TestAttempt | null;
  completedModules: number[];
  onNavigate: (section: SectionId) => void;
}

const PHASE_OPTIONS = [
  'Fase A (Kelas I–II)',
  'Fase B (Kelas III–IV)',
  'Fase C (Kelas V–VI)',
  'Kepala Sekolah / Pengawas',
];

export const HeroOverview: React.FC<HeroOverviewProps> = ({
  profile,
  onUpdateProfile,
  pretest,
  posttest,
  completedModules,
  onNavigate,
}) => {
  const [heroImgError, setHeroImgError] = useState(false);
  const [copiedLink, setCopiedLink] = useState<'pretest' | 'posttest' | null>(null);

  const handleCopyQuickLink = async (type: 'pretest' | 'posttest') => {
    const url = buildDirectLink(type);
    const ok = await copyTextToClipboard(url);
    if (ok) {
      setCopiedLink(type);
      setTimeout(() => setCopiedLink(null), 2000);
    }
  };

  const gainValue =
    pretest && posttest ? posttest.score - pretest.score : null;

  return (
    <div className="space-y-10">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <p className="text-xs sm:text-sm font-medium text-slate-500">
              Media Penguatan Guru Sekolah Dasar · Literasi & Numerasi · Berbasis Data
            </p>
            <h1 className="mt-3 text-3xl sm:text-4xl font-display font-bold text-slate-900 leading-tight text-balance">
              Analisis Hasil TKA dan Rapor Pendidikan untuk Pembelajaran SD yang Tepat Sasaran
            </h1>
            <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-2xl">
              Pelajari langkah sistematis membedah hasil Tes Kemampuan Akademik (TKA) kelas dan indikator A.1–A.2 Rapor Pendidikan melalui simulasi interaktif, lengkap dengan Pretest dan Post-Test berbasis tautan serta ringkasan bukti belajar siap kirim.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate(pretest ? 'materi' : 'pretest')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{pretest ? 'Lanjut ke Materi Analisis' : 'Mulai dari Pretest'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('posttest')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Buka Post-Test</span>
            </button>

            <button
              type="button"
              onClick={() => handleCopyQuickLink('pretest')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedLink === 'pretest' ? (
                <>
                  <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                  <span className="text-emerald-700">Link Pretest Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Salin Link Pretest</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Hero Visual Container */}
        <div className="lg:col-span-5 rounded-xl border border-slate-200 overflow-hidden bg-white min-h-[260px]">
          {!heroImgError ? (
            <img
              src={heroIllustration}
              alt="Ilustrasi guru SD menganalisis data literasi, numerasi, dan Rapor Pendidikan di kelas"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgError(true)}
              className="w-full h-full lg:h-full object-cover"
            />
          ) : (
            <div className="w-full h-full min-h-[260px] bg-slate-100 flex flex-col items-center justify-center p-8 text-center">
              <FileSpreadsheet className="w-12 h-12 text-blue-700 mb-3" aria-hidden="true" />
              <p className="font-display font-semibold text-slate-900">
                Alur Analisis TKA & Rapor Pendidikan SD
              </p>
              <p className="text-sm text-slate-600 mt-1">
                Identifikasi · Refleksi · Benahi · Tindak Lanjut Kelas
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 4-Step Learning Flow Strip */}
      <section aria-label="Alur belajar mandiri guru">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h2 className="text-xl font-display font-bold text-slate-900">
            Alur Penguatan Kompetensi Guru
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            4 tahap terstruktur · Dapat diakses langsung melalui tautan masing-masing
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Step 1: Pretest */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>01 · Pemetaan Awal</span>
                <span className="font-mono tabular-nums font-medium text-slate-700">
                  {pretest ? `${pretest.score}/100` : '8 Soal'}
                </span>
              </div>
              <h3 className="mt-2 text-base font-display font-bold text-slate-900">
                Pretest Diagnostik
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                Ukur pemahaman awal tentang analisis TKA, Rapor Pendidikan, dan strategi lit-num SD.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => onNavigate('pretest')}
                className="text-sm font-semibold text-blue-700 hover:text-blue-800 inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                <span>{pretest ? 'Lihat / Ulangi' : 'Kerjakan Pretest'}</span>
              </button>
              <button
                type="button"
                onClick={() => handleCopyQuickLink('pretest')}
                title="Salin tautan Pretest"
                className="text-xs text-slate-500 hover:text-slate-900 cursor-pointer whitespace-nowrap"
              >
                {copiedLink === 'pretest' ? 'Tersalin' : 'Salin Link'}
              </button>
            </div>
          </div>

          {/* Step 2: Materi */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>02 · Eksplorasi & Simulasi</span>
                <span className="font-mono tabular-nums font-medium text-slate-700">
                  {completedModules.length}/4 Modul
                </span>
              </div>
              <h3 className="mt-2 text-base font-display font-bold text-slate-900">
                Materi Analisis Data
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                Simulasi bedah skor TKA siswa kelas, siklus IRB Rapor Pendidikan, dan strategi kelas.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => onNavigate('materi')}
                className="text-sm font-semibold text-blue-700 hover:text-blue-800 inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Pelajari Materi</span>
              </button>
              <span className="text-xs text-slate-400">Interaktif</span>
            </div>
          </div>

          {/* Step 3: Post-Test */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>03 · Evaluasi Penguasaan</span>
                <span className="font-mono tabular-nums font-medium text-slate-700">
                  {posttest ? `${posttest.score}/100` : '8 Soal'}
                </span>
              </div>
              <h3 className="mt-2 text-base font-display font-bold text-slate-900">
                Post-Test Akhir
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                Evaluasi peningkatan kompetensi setelah mempelajari proses analisis TKA dan PBD.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => onNavigate('posttest')}
                className="text-sm font-semibold text-blue-700 hover:text-blue-800 inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>{posttest ? 'Lihat / Ulangi' : 'Kerjakan Post-Test'}</span>
              </button>
              <button
                type="button"
                onClick={() => handleCopyQuickLink('posttest')}
                title="Salin tautan Post-Test"
                className="text-xs text-slate-500 hover:text-slate-900 cursor-pointer whitespace-nowrap"
              >
                {copiedLink === 'posttest' ? 'Tersalin' : 'Salin Link'}
              </button>
            </div>
          </div>

          {/* Step 4: Hasil & Salin Ringkasan */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>04 · Bukti Belajar</span>
                <span className="font-mono tabular-nums font-medium text-slate-700">
                  {gainValue !== null
                    ? `${gainValue >= 0 ? '+' : ''}${gainValue} poin`
                    : 'Grafik & Salin'}
                </span>
              </div>
              <h3 className="mt-2 text-base font-display font-bold text-slate-900">
                Perbandingan & Ringkasan
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                Lihat grafik Pretest vs Post-Test, rekomendasi belajar, dan salin bukti ke Kepala Sekolah.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => onNavigate('hasil')}
                className="text-sm font-semibold text-blue-700 hover:text-blue-800 inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                <BarChart3 className="w-4 h-4" aria-hidden="true" />
                <span>Buka Laporan Hasil</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Identitas Guru Ringkas */}
      <section className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200">
          <div>
            <h2 className="text-lg font-display font-bold text-slate-900">
              Identitas Guru untuk Laporan Bukti Belajar
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Data ini tersimpan otomatis di perangkat Anda dan langsung mengisi ringkasan hasil yang dikirim ke Kepala Sekolah atau Komunitas Belajar.
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label
              htmlFor="teacher-name"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Nama Lengkap & Gelar
            </label>
            <input
              id="teacher-name"
              type="text"
              value={profile.name}
              onChange={(e) =>
                onUpdateProfile({ ...profile, name: e.target.value })
              }
              placeholder="Contoh: Siti Rahmawati, S.Pd."
              className="w-full px-3.5 py-2 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
            />
          </div>

          <div>
            <label
              htmlFor="teacher-school"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Asal Sekolah (SD/MI)
            </label>
            <input
              id="teacher-school"
              type="text"
              value={profile.school}
              onChange={(e) =>
                onUpdateProfile({ ...profile, school: e.target.value })
              }
              placeholder="Contoh: SDN 01 Harapan"
              className="w-full px-3.5 py-2 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
            />
          </div>

          <div>
            <label
              htmlFor="teacher-phase"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Fase / Kelas Mengajar
            </label>
            <select
              id="teacher-phase"
              value={profile.gradePhase}
              onChange={(e) =>
                onUpdateProfile({ ...profile, gradePhase: e.target.value })
              }
              className="w-full px-3.5 py-2 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
            >
              {PHASE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="teacher-kombel"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Nama Kombel / KKG (Opsional)
            </label>
            <input
              id="teacher-kombel"
              type="text"
              value={profile.kombel}
              onChange={(e) =>
                onUpdateProfile({ ...profile, kombel: e.target.value })
              }
              placeholder="Contoh: Kombel Cendekia Gugus 2"
              className="w-full px-3.5 py-2 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
