import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  Copy,
  Download,
  Minus,
  TrendingDown,
  TrendingUp,
  Users,
} from 'lucide-react';
import { DOMAIN_META } from '../data/learningContent';
import {
  CompetencyDomain,
  SectionId,
  TeacherProfile,
  TestAttempt,
} from '../types/learning';
import {
  buildSummaryClipboardText,
  calculateNGain,
  copyTextToClipboard,
  generateFollowUpRecommendations,
  getScoreCategory,
} from '../utils/storageAndLinks';
import kombelIllustration from '../assets/images/ilustrasi_kombel_guru_1796393048071.jpg';

interface ResultsDashboardProps {
  profile: TeacherProfile;
  onUpdateProfile: (profile: TeacherProfile) => void;
  pretest: TestAttempt | null;
  posttest: TestAttempt | null;
  onNavigate: (section: SectionId) => void;
}

export const ResultsDashboard: React.FC<ResultsDashboardProps> = ({
  profile,
  onUpdateProfile,
  pretest,
  posttest,
  onNavigate,
}) => {
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [kombelImgError, setKombelImgError] = useState(false);

  const recommendations = useMemo(
    () => generateFollowUpRecommendations(pretest, posttest),
    [pretest, posttest]
  );

  const summaryText = useMemo(
    () => buildSummaryClipboardText(profile, pretest, posttest, recommendations),
    [profile, pretest, posttest, recommendations]
  );

  const gainStats = useMemo(() => {
    if (!pretest || !posttest) return null;
    return calculateNGain(pretest.score, posttest.score);
  }, [pretest, posttest]);

  const handleCopySummary = async () => {
    const ok = await copyTextToClipboard(summaryText);
    if (ok) {
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    }
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([summaryText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const safeName = (profile.name || 'guru-sd')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');
    link.href = url;
    link.download = `ringkasan-litnum-${safeName}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const preCategory = pretest ? getScoreCategory(pretest.score) : null;
  const postCategory = posttest ? getScoreCategory(posttest.score) : null;

  // SVG chart geometry for Pretest vs Post-Test bar comparison
  const preHeight = pretest ? Math.max(4, (pretest.score / 100) * 140) : 0;
  const postHeight = posttest ? Math.max(4, (posttest.score / 100) * 140) : 0;
  const benchmarkY = 170 - (75 / 100) * 140;

  return (
    <div className="space-y-8">
      {/* Header & Main Salin Ringkasan CTA */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <p className="text-xs sm:text-sm text-slate-500">
            Tahap 4 · Evaluasi & Bukti Belajar Guru SD
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-display font-bold text-slate-900">
            Perbandingan Skor Pretest vs Post-Test & Tindak Lanjut
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Pantau peningkatan kompetensi analisis TKA & Rapor Pendidikan lalu salin ringkasan hasil untuk Kepala Sekolah atau Komunitas Belajar.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCopySummary}
            className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              copiedSummary
                ? 'bg-emerald-700 text-white'
                : 'bg-blue-700 hover:bg-blue-800 text-white'
            }`}
          >
            {copiedSummary ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Ringkasan Hasil Tersalin</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>Salin Ringkasan Hasil</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownloadTxt}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Unduh (.txt)</span>
          </button>
        </div>
      </div>

      {/* Incomplete Prompt if either Pretest or Post-Test is missing */}
      {(!pretest || !posttest) && (
        <div className="bg-amber-50/70 rounded-xl border border-amber-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-amber-950">
              {!pretest && !posttest
                ? 'Anda belum mengerjakan Pretest dan Post-Test.'
                : !pretest
                ? 'Anda sudah menyelesaikan Post-Test, tetapi Pretest belum dikerjakan.'
                : 'Pretest sudah selesai. Kerjakan Post-Test setelah belajar materi untuk melihat selisih peningkatan skor.'}
            </p>
            <p className="text-xs text-amber-900/80 mt-0.5">
              Perbandingan selisih poin dan N-Gain akan tampil otomatis setelah kedua tes diselesaikan.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {!pretest && (
              <button
                type="button"
                onClick={() => onNavigate('pretest')}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
              >
                <span>Kerjakan Pretest</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
            {!posttest && (
              <button
                type="button"
                onClick={() => onNavigate('posttest')}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer"
              >
                <span>Kerjakan Post-Test</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* 3 Score KPI Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Pretest */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <p className="text-xs font-semibold text-slate-500">
            Skor Pretest (Pemetaan Awal)
          </p>
          {pretest ? (
            <>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-4xl font-mono font-bold tabular-nums text-slate-900">
                  {pretest.score}
                </span>
                <span className="text-sm font-mono text-slate-500">/ 100</span>
              </div>
              <p className="mt-2 text-xs text-slate-600 font-mono tabular-nums">
                {pretest.correctCount} dari {pretest.totalCount} soal benar · Kategori:{' '}
                <span className="font-sans font-semibold text-slate-800">
                  {preCategory?.label}
                </span>
              </p>
            </>
          ) : (
            <div className="mt-3">
              <p className="text-2xl font-mono font-bold text-slate-300">—</p>
              <button
                type="button"
                onClick={() => onNavigate('pretest')}
                className="mt-2 text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
              >
                Mulai Pretest sekarang
              </button>
            </div>
          )}
        </div>

        {/* Card 2: Post-Test */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <p className="text-xs font-semibold text-slate-500">
            Skor Post-Test (Evaluasi Akhir)
          </p>
          {posttest ? (
            <>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-4xl font-mono font-bold tabular-nums text-blue-700">
                  {posttest.score}
                </span>
                <span className="text-sm font-mono text-slate-500">/ 100</span>
              </div>
              <p className="mt-2 text-xs text-slate-600 font-mono tabular-nums">
                {posttest.correctCount} dari {posttest.totalCount} soal benar · Kategori:{' '}
                <span className="font-sans font-semibold text-slate-800">
                  {postCategory?.label}
                </span>
              </p>
            </>
          ) : (
            <div className="mt-3">
              <p className="text-2xl font-mono font-bold text-slate-300">—</p>
              <button
                type="button"
                onClick={() => onNavigate('posttest')}
                className="mt-2 text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
              >
                Mulai Post-Test sekarang
              </button>
            </div>
          )}
        </div>

        {/* Card 3: Selisih Peningkatan */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <p className="text-xs font-semibold text-slate-500">
            Selisih Peningkatan Skor
          </p>
          {gainStats ? (
            <>
              <div className="mt-3 flex items-center gap-2.5">
                {gainStats.delta > 0 ? (
                  <TrendingUp className="w-7 h-7 text-emerald-700" aria-hidden="true" />
                ) : gainStats.delta < 0 ? (
                  <TrendingDown className="w-7 h-7 text-red-700" aria-hidden="true" />
                ) : (
                  <Minus className="w-7 h-7 text-amber-600" aria-hidden="true" />
                )}
                <span
                  className={`text-4xl font-mono font-bold tabular-nums ${
                    gainStats.delta > 0
                      ? 'text-emerald-700'
                      : gainStats.delta < 0
                      ? 'text-red-700'
                      : 'text-amber-700'
                  }`}
                >
                  {gainStats.delta > 0 ? `+${gainStats.delta}` : gainStats.delta}
                </span>
                <span className="text-sm font-medium text-slate-600">poin</span>
              </div>
              <p className="mt-2 text-xs text-slate-600 font-mono tabular-nums">
                N-Gain: {gainStats.nGain} ·{' '}
                <span className="font-sans font-semibold text-slate-800">
                  Efektivitas {gainStats.category}
                </span>
              </p>
            </>
          ) : (
            <div className="mt-3">
              <p className="text-2xl font-mono font-bold text-slate-300">—</p>
              <p className="mt-2 text-xs text-slate-500">
                Terhitung otomatis setelah Pretest & Post-Test terisi.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Visual Comparison Charts */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: SVG Bar Comparison Chart */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-display font-bold text-slate-900">
              Grafik Skor Pretest vs Post-Test
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Garis putus-putus menandai target capaian Cakap (75 poin).
            </p>
          </div>

          <div className="mt-5">
            <svg
              viewBox="0 0 340 210"
              className="w-full h-auto"
              role="img"
              aria-label="Grafik batang perbandingan skor Pretest dan Post-Test"
            >
              {/* Horizontal Grid Lines */}
              {[0, 25, 50, 75, 100].map((tick) => {
                const y = 170 - (tick / 100) * 140;
                return (
                  <g key={tick}>
                    <line
                      x1={42}
                      y1={y}
                      x2={320}
                      y2={y}
                      stroke={tick === 75 ? '#059669' : '#E2E8F0'}
                      strokeWidth={tick === 75 ? 1.5 : 1}
                      strokeDasharray={tick === 75 ? '4 4' : undefined}
                    />
                    <text
                      x={34}
                      y={y + 4}
                      textAnchor="end"
                      className="fill-slate-400 text-[10px] font-mono"
                    >
                      {tick}
                    </text>
                  </g>
                );
              })}

              {/* Benchmark Label */}
              <text
                x={318}
                y={benchmarkY - 5}
                textAnchor="end"
                className="fill-emerald-700 text-[10px] font-medium"
              >
                Target Cakap (75)
              </text>

              {/* Pretest Bar */}
              <rect
                x={88}
                y={pretest ? 170 - preHeight : 166}
                width={58}
                height={pretest ? preHeight : 4}
                rx={6}
                fill={pretest ? '#64748B' : '#E2E8F0'}
              />
              <text
                x={117}
                y={pretest ? 162 - preHeight : 158}
                textAnchor="middle"
                className="fill-slate-800 text-[13px] font-mono font-bold"
              >
                {pretest ? pretest.score : '—'}
              </text>
              <text
                x={117}
                y={192}
                textAnchor="middle"
                className="fill-slate-700 text-[12px] font-semibold"
              >
                Pretest
              </text>

              {/* Post-Test Bar */}
              <rect
                x={204}
                y={posttest ? 170 - postHeight : 166}
                width={58}
                height={posttest ? postHeight : 4}
                rx={6}
                fill={posttest ? '#1D4ED8' : '#E2E8F0'}
              />
              <text
                x={233}
                y={posttest ? 162 - postHeight : 158}
                textAnchor="middle"
                className="fill-blue-700 text-[13px] font-mono font-bold"
              >
                {posttest ? posttest.score : '—'}
              </text>
              <text
                x={233}
                y={192}
                textAnchor="middle"
                className="fill-slate-700 text-[12px] font-semibold"
              >
                Post-Test
              </text>

              {/* Delta Badge Connector */}
              {gainStats && (
                <text
                  x={175}
                  y={24}
                  textAnchor="middle"
                  className={`text-[12px] font-mono font-bold ${
                    gainStats.delta >= 0 ? 'fill-emerald-700' : 'fill-red-700'
                  }`}
                >
                  {gainStats.delta >= 0 ? `+${gainStats.delta}` : gainStats.delta} poin
                </text>
              )}
            </svg>
          </div>
        </div>

        {/* Right: Domain-by-Domain Grouped Comparison */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-display font-bold text-slate-900">
                Perbandingan Per Aspek Kompetensi
              </h2>
              <div className="flex items-center gap-4 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-2 rounded-sm bg-slate-500 inline-block" />
                  Pretest
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-2 rounded-sm bg-blue-700 inline-block" />
                  Post-Test
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Persentase ketepatan jawaban pada 4 aspek inti penguatan literasi dan numerasi.
            </p>
          </div>

          <div className="mt-5 space-y-5">
            {(Object.keys(DOMAIN_META) as CompetencyDomain[]).map((domain) => {
              const meta = DOMAIN_META[domain];
              const preVal = pretest?.domainScores[domain]?.percentage ?? null;
              const postVal = posttest?.domainScores[domain]?.percentage ?? null;
              const diff =
                preVal !== null && postVal !== null ? postVal - preVal : null;

              return (
                <div key={domain} className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-800">
                      {meta.shortLabel}
                    </span>
                    <div className="flex items-center gap-3 text-xs font-mono tabular-nums shrink-0">
                      <span className="text-slate-600">
                        Pre: {preVal !== null ? `${preVal}%` : '—'}
                      </span>
                      <span className="text-blue-700 font-semibold">
                        Post: {postVal !== null ? `${postVal}%` : '—'}
                      </span>
                      {diff !== null && (
                        <span
                          className={`font-semibold ${
                            diff > 0
                              ? 'text-emerald-700'
                              : diff < 0
                              ? 'text-red-700'
                              : 'text-slate-500'
                          }`}
                        >
                          ({diff > 0 ? `+${diff}%` : `${diff}%`})
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-slate-500 rounded-full transition-all duration-300"
                        style={{ width: `${preVal ?? 0}%` }}
                      />
                    </div>
                    <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-700 rounded-full transition-all duration-300"
                        style={{ width: `${postVal ?? 0}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Personalized Follow-up Recommendations */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="lg:col-span-4 bg-slate-50 border-b lg:border-b-0 lg:border-r border-slate-200 min-h-[220px]">
          {!kombelImgError ? (
            <img
              src={kombelIllustration}
              alt="Ilustrasi guru SD berdiskusi bersama di Komunitas Belajar sekolah"
              referrerPolicy="no-referrer"
              onError={() => setKombelImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full min-h-[220px] flex flex-col items-center justify-center p-6 text-center">
              <Users className="w-10 h-10 text-blue-700 mb-2" aria-hidden="true" />
              <p className="font-display font-bold text-slate-900 text-sm">
                Tindak Lanjut Kombel & Kelas SD
              </p>
            </div>
          )}
        </div>

        <div className="lg:col-span-8 p-6 space-y-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
              <Award className="w-4 h-4" aria-hidden="true" />
              <span>Rekomendasi Tindak Lanjut Belajar Guru</span>
            </div>
            <h2 className="mt-1 text-xl font-display font-bold text-slate-900">
              {recommendations.levelTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-600 leading-relaxed">
              {recommendations.levelSummary}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-slate-200">
            <div className="space-y-2">
              <h3 className="text-xs font-semibold text-slate-900">
                1. Penguatan Mandiri
              </h3>
              <ul className="space-y-2 text-xs text-slate-600 leading-relaxed list-disc pl-4">
                {recommendations.personalStudyActions.map((act, i) => (
                  <li key={i}>{act}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-semibold text-slate-900">
                2. Aksi di Kelas SD
              </h3>
              <ul className="space-y-2 text-xs text-slate-600 leading-relaxed list-disc pl-4">
                {recommendations.classroomActions.map((act, i) => (
                  <li key={i}>{act}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-semibold text-slate-900">
                3. Berbagi di Kombel / Kepsek
              </h3>
              <ul className="space-y-2 text-xs text-slate-600 leading-relaxed list-disc pl-4">
                {recommendations.kombelActions.map((act, i) => (
                  <li key={i}>{act}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Shareable Summary Preview & Quick Identity Check */}
      <section className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-display font-bold text-slate-900">
              Pratinjau Ringkasan Bukti Belajar Siap Kirim
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Lengkapi identitas Anda jika belum diisi, lalu klik tombol Salin Ringkasan Hasil untuk langsung ditempel ke WhatsApp Kepala Sekolah atau grup Komunitas Belajar.
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopySummary}
            className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              copiedSummary
                ? 'bg-emerald-700 text-white'
                : 'bg-blue-700 hover:bg-blue-800 text-white'
            }`}
          >
            {copiedSummary ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Tersalin ke Clipboard</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>Salin Ringkasan Hasil</span>
              </>
            )}
          </button>
        </div>

        {/* Inline profile inputs right above preview */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="text"
            aria-label="Nama Guru"
            value={profile.name}
            onChange={(e) =>
              onUpdateProfile({ ...profile, name: e.target.value })
            }
            placeholder="Nama Guru (mis. Budi Santoso, S.Pd.)"
            className="px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
          />
          <input
            type="text"
            aria-label="Asal SD"
            value={profile.school}
            onChange={(e) =>
              onUpdateProfile({ ...profile, school: e.target.value })
            }
            placeholder="Nama SD (mis. SDN 03 Nusantara)"
            className="px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
          />
          <input
            type="text"
            aria-label="Nama Kombel"
            value={profile.kombel}
            onChange={(e) =>
              onUpdateProfile({ ...profile, kombel: e.target.value })
            }
            placeholder="Nama Kombel / KKG (opsional)"
            className="px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
          />
        </div>

        <pre className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono text-slate-800 whitespace-pre-wrap leading-relaxed overflow-x-auto">
          {summaryText}
        </pre>
      </section>
    </div>
  );
};
