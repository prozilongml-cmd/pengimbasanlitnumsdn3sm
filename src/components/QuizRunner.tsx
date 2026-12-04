import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  QuizQuestion,
  SectionId,
  TeacherProfile,
  TestAttempt,
} from '../types/learning';
import {
  buildDirectLink,
  copyTextToClipboard,
  evaluateTestAttempt,
} from '../utils/storageAndLinks';

interface QuizRunnerProps {
  mode: 'pretest' | 'posttest';
  questions: QuizQuestion[];
  existingAttempt: TestAttempt | null;
  profile: TeacherProfile;
  onUpdateProfile: (profile: TeacherProfile) => void;
  onSubmitAttempt: (attempt: TestAttempt) => void;
  onRetake: () => void;
  onNavigate: (section: SectionId) => void;
}

export const QuizRunner: React.FC<QuizRunnerProps> = ({
  mode,
  questions,
  existingAttempt,
  profile,
  onUpdateProfile,
  onSubmitAttempt,
  onRetake,
  onNavigate,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [copiedLink, setCopiedLink] = useState(false);

  // Reset local draft answers when switching between pretest and posttest or retaking
  useEffect(() => {
    setCurrentIdx(0);
    setAnswers(existingAttempt?.answers ?? {});
  }, [mode, existingAttempt]);

  const isSubmitted = existingAttempt !== null;
  const currentQ = questions[currentIdx];
  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === questions.length;

  const title =
    mode === 'pretest'
      ? 'Pretest Penguatan Literasi & Numerasi SD'
      : 'Post-Test Analisis TKA & Rapor Pendidikan';

  const subtitle =
    mode === 'pretest'
      ? 'Pemetaan pemahaman awal guru sebelum mempelajari materi interaktif · 8 Soal Pilihan Ganda'
      : 'Evaluasi penguasaan setelah menyelesaikan modul simulasi TKA & Rapor Pendidikan · 8 Soal Pilihan Ganda';

  const handleCopyQuizLink = async () => {
    const url = buildDirectLink(mode);
    const ok = await copyTextToClipboard(url);
    if (ok) {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (isSubmitted) return;
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const handleFinish = () => {
    if (!allAnswered) return;
    const result = evaluateTestAttempt(mode, questions, answers);
    onSubmitAttempt(result);
  };

  const optionLetters = ['A', 'B', 'C', 'D'];

  return (
    <div className="space-y-6">
      {/* Header Card with Direct Shareable Link */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-xs sm:text-sm text-slate-500">
              {mode === 'pretest' ? 'Tahap 1 · Pretest' : 'Tahap 3 · Post-Test'} · Akses Langsung via Tautan
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-display font-bold text-slate-900">
              {title}
            </h1>
            <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
          </div>

          <button
            type="button"
            onClick={handleCopyQuizLink}
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              copiedLink
                ? 'bg-emerald-700 text-white border-emerald-700'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            {copiedLink ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Tautan {mode === 'pretest' ? 'Pretest' : 'Post-Test'} Tersalin</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>Salin Link {mode === 'pretest' ? 'Pretest' : 'Post-Test'}</span>
              </>
            )}
          </button>
        </div>

        {/* Quick Teacher Identity Strip if opened directly via shared link */}
        <div className="mt-5 pt-5 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label
              htmlFor={`quiz-name-${mode}`}
              className="block text-xs font-medium text-slate-600 mb-1"
            >
              Nama Guru
            </label>
            <input
              id={`quiz-name-${mode}`}
              type="text"
              value={profile.name}
              onChange={(e) =>
                onUpdateProfile({ ...profile, name: e.target.value })
              }
              placeholder="Isi nama Anda..."
              className="w-full px-3 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
            />
          </div>
          <div>
            <label
              htmlFor={`quiz-school-${mode}`}
              className="block text-xs font-medium text-slate-600 mb-1"
            >
              Asal SD / MI
            </label>
            <input
              id={`quiz-school-${mode}`}
              type="text"
              value={profile.school}
              onChange={(e) =>
                onUpdateProfile({ ...profile, school: e.target.value })
              }
              placeholder="Contoh: SDN 02 Maju"
              className="w-full px-3 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
            />
          </div>
          <div>
            <label
              htmlFor={`quiz-kombel-${mode}`}
              className="block text-xs font-medium text-slate-600 mb-1"
            >
              Kombel / KKG (Opsional)
            </label>
            <input
              id={`quiz-kombel-${mode}`}
              type="text"
              value={profile.kombel}
              onChange={(e) =>
                onUpdateProfile({ ...profile, kombel: e.target.value })
              }
              placeholder="Contoh: Kombel Gugus 1"
              className="w-full px-3 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
            />
          </div>
        </div>
      </div>

      {/* Submitted Banner */}
      {isSubmitted && existingAttempt && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-emerald-700">
              {mode === 'pretest' ? 'Pretest Selesai Dikerjakan' : 'Post-Test Selesai Dikerjakan'}
            </p>
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-mono font-bold tabular-nums text-slate-900">
                {existingAttempt.score}
              </span>
              <span className="text-sm text-slate-600 font-mono tabular-nums">
                / 100 ({existingAttempt.correctCount} dari {existingAttempt.totalCount} soal benar)
              </span>
            </div>
            <p className="text-sm text-slate-600">
              Anda dapat meninjau kunci jawaban & pembahasan setiap nomor di bawah ini.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onRetake}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Ulangi Tes</span>
            </button>

            {mode === 'pretest' ? (
              <button
                type="button"
                onClick={() => onNavigate('materi')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
              >
                <span>Lanjut ke Materi Analisis</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate('hasil')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
              >
                <span>Lihat Perbandingan Skor & Ringkasan</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Main Quiz Workspace: Navigator + Question Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Question Navigator */}
        <aside className="lg:col-span-4 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-display font-bold text-slate-900">
              Navigasi Nomor Soal
            </h2>
            <span className="text-xs font-mono tabular-nums text-slate-600">
              {answeredCount}/{questions.length} terjawab
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {questions.map((q, idx) => {
              const isCurrent = idx === currentIdx;
              const userAnswer = answers[q.id];
              const hasAnswer = userAnswer !== undefined;
              const isCorrect = isSubmitted && userAnswer === q.correctIndex;
              const isWrong = isSubmitted && userAnswer !== q.correctIndex;

              let btnStyle =
                'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100';
              if (isSubmitted) {
                btnStyle = isCorrect
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                  : isWrong
                  ? 'bg-red-50 text-red-800 border-red-300'
                  : btnStyle;
              } else if (hasAnswer) {
                btnStyle = 'bg-blue-50 text-blue-800 border-blue-300';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-11 rounded-lg border font-mono text-sm font-semibold tabular-nums transition-colors cursor-pointer ${btnStyle} ${
                    isCurrent ? 'ring-2 ring-blue-700 ring-offset-1' : ''
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          {!isSubmitted && (
            <div className="pt-3 border-t border-slate-200">
              <button
                type="button"
                disabled={!allAnswered}
                onClick={handleFinish}
                className={`w-full py-2.5 px-4 text-sm font-semibold rounded-lg transition-colors ${
                  allAnswered
                    ? 'bg-blue-700 hover:bg-blue-800 text-white cursor-pointer'
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
              >
                {allAnswered
                  ? `Kirim Jawaban ${mode === 'pretest' ? 'Pretest' : 'Post-Test'}`
                  : `Lengkapi Semua Soal (${questions.length - answeredCount} lagi)`}
              </button>
            </div>
          )}
        </aside>

        {/* Active Question Card */}
        <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>
              Soal {currentIdx + 1} dari {questions.length} · {currentQ.domainLabel}
            </span>
            <span className="font-medium text-slate-700">{currentQ.focusTag}</span>
          </div>

          {currentQ.scenario && (
            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-700 leading-relaxed">
              <p className="text-xs font-semibold text-slate-800 mb-1">
                Studi Kasus Data
              </p>
              <p>{currentQ.scenario}</p>
            </div>
          )}

          <h3 className="text-base sm:text-lg font-semibold text-slate-900 leading-relaxed">
            {currentQ.prompt}
          </h3>

          <div className="space-y-2.5">
            {currentQ.options.map((opt, optIdx) => {
              const selected = answers[currentQ.id] === optIdx;
              const isCorrectOption = currentQ.correctIndex === optIdx;

              let cardStyle =
                'border-slate-200 bg-white hover:bg-slate-50 text-slate-800';
              if (isSubmitted) {
                if (isCorrectOption) {
                  cardStyle =
                    'border-emerald-300 bg-emerald-50/70 text-emerald-950';
                } else if (selected && !isCorrectOption) {
                  cardStyle = 'border-red-300 bg-red-50/70 text-red-950';
                } else {
                  cardStyle = 'border-slate-200 bg-white text-slate-500';
                }
              } else if (selected) {
                cardStyle = 'border-blue-600 bg-blue-50/70 text-slate-900';
              }

              return (
                <button
                  key={optIdx}
                  type="button"
                  disabled={isSubmitted}
                  onClick={() => handleSelectOption(currentQ.id, optIdx)}
                  className={`w-full min-h-[48px] p-4 rounded-lg border text-left text-sm leading-relaxed flex items-start gap-3 transition-colors ${cardStyle} ${
                    isSubmitted ? 'cursor-default' : 'cursor-pointer'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-mono font-semibold shrink-0 mt-0.5 ${
                      selected
                        ? isSubmitted
                          ? isCorrectOption
                            ? 'bg-emerald-700 text-white'
                            : 'bg-red-700 text-white'
                          : 'bg-blue-700 text-white'
                        : isSubmitted && isCorrectOption
                        ? 'bg-emerald-700 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {optionLetters[optIdx]}
                  </span>
                  <span className="flex-1">{opt}</span>
                  {isSubmitted && isCorrectOption && (
                    <CheckCircle2
                      className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5"
                      aria-label="Jawaban Benar"
                    />
                  )}
                  {isSubmitted && selected && !isCorrectOption && (
                    <XCircle
                      className="w-5 h-5 text-red-700 shrink-0 mt-0.5"
                      aria-label="Jawaban Kurang Tepat"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Pembahasan after submit */}
          {isSubmitted && (
            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5">
              <p className="text-xs font-semibold text-slate-900">
                Pembahasan Pedagogis
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">
                {currentQ.explanation}
              </p>
            </div>
          )}

          {/* Previous / Next Controls */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                currentIdx === 0
                  ? 'text-slate-400 bg-slate-100 cursor-not-allowed'
                  : 'text-slate-700 bg-slate-100 hover:bg-slate-200 cursor-pointer'
              }`}
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Sebelumnya</span>
            </button>

            {currentIdx < questions.length - 1 ? (
              <button
                type="button"
                onClick={() =>
                  setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
              >
                <span>Soal Berikutnya</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : !isSubmitted ? (
              <button
                type="button"
                disabled={!allAnswered}
                onClick={handleFinish}
                className={`inline-flex items-center gap-1.5 px-5 py-2 text-sm font-semibold rounded-lg transition-colors ${
                  allAnswered
                    ? 'bg-emerald-700 hover:bg-emerald-800 text-white cursor-pointer'
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
              >
                <span>Selesai & Lihat Skor</span>
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() =>
                  onNavigate(mode === 'pretest' ? 'materi' : 'hasil')
                }
                className="inline-flex items-center gap-1.5 px-5 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
              >
                <span>
                  {mode === 'pretest' ? 'Lanjut ke Materi' : 'Lihat Grafik Hasil'}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
