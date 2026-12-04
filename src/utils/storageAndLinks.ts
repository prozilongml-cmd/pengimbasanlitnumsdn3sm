import { DOMAIN_META } from '../data/learningContent';
import {
  CompetencyDomain,
  DomainScoreBreakdown,
  FollowUpRecommendation,
  QuizQuestion,
  SectionId,
  TeacherProfile,
  TestAttempt,
} from '../types/learning';

const STORAGE_KEYS = {
  profile: 'litnum_sd_teacher_profile_v1',
  pretest: 'litnum_sd_pretest_v1',
  posttest: 'litnum_sd_posttest_v1',
  modules: 'litnum_sd_completed_modules_v1',
};

const VALID_SECTIONS: SectionId[] = [
  'beranda',
  'materi',
  'pretest',
  'posttest',
  'hasil',
];

export function getInitialSectionFromUrl(): SectionId {
  if (typeof window === 'undefined') return 'beranda';
  const params = new URLSearchParams(window.location.search);
  const tabParam = params.get('tab') as SectionId | null;
  if (tabParam && VALID_SECTIONS.includes(tabParam)) {
    return tabParam;
  }
  const hashClean = window.location.hash.replace('#', '') as SectionId;
  if (hashClean && VALID_SECTIONS.includes(hashClean)) {
    return hashClean;
  }
  return 'beranda';
}

export function syncSectionToUrl(section: SectionId): void {
  if (typeof window === 'undefined') return;
  const url = new URL(window.location.href);
  if (section === 'beranda') {
    url.searchParams.delete('tab');
  } else {
    url.searchParams.set('tab', section);
  }
  url.hash = '';
  window.history.replaceState({}, '', url.toString());
}

export function buildDirectLink(section: SectionId): string {
  if (typeof window === 'undefined') return '';
  const url = new URL(window.location.href);
  if (url.hostname.startsWith('ais-dev-')) {
    url.hostname = url.hostname.replace(/^ais-dev-/, 'ais-pre-');
  }
  url.hash = '';
  if (section === 'beranda') {
    url.searchParams.delete('tab');
  } else {
    url.searchParams.set('tab', section);
  }
  return url.toString();
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  if (typeof document !== 'undefined') {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  }
  return false;
}

export function loadTeacherProfile(): TeacherProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.profile);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore storage read error
  }
  return {
    name: '',
    school: '',
    gradePhase: 'Fase B (Kelas III–IV)',
    kombel: '',
  };
}

export function saveTeacherProfile(profile: TeacherProfile): void {
  try {
    localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
  } catch {
    // ignore storage write error
  }
}

export function loadTestAttempt(type: 'pretest' | 'posttest'): TestAttempt | null {
  try {
    const raw = localStorage.getItem(
      type === 'pretest' ? STORAGE_KEYS.pretest : STORAGE_KEYS.posttest
    );
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return null;
}

export function saveTestAttempt(attempt: TestAttempt): void {
  try {
    localStorage.setItem(
      attempt.type === 'pretest' ? STORAGE_KEYS.pretest : STORAGE_KEYS.posttest,
      JSON.stringify(attempt)
    );
  } catch {
    // ignore
  }
}

export function clearTestAttempt(type: 'pretest' | 'posttest'): void {
  try {
    localStorage.removeItem(
      type === 'pretest' ? STORAGE_KEYS.pretest : STORAGE_KEYS.posttest
    );
  } catch {
    // ignore
  }
}

export function loadCompletedModules(): number[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.modules);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return [];
}

export function saveCompletedModules(ids: number[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.modules, JSON.stringify(ids));
  } catch {
    // ignore
  }
}

export function evaluateTestAttempt(
  type: 'pretest' | 'posttest',
  questions: QuizQuestion[],
  answers: Record<string, number>
): TestAttempt {
  const domainAccumulator: Record<
    CompetencyDomain,
    { correct: number; total: number }
  > = {
    struktur: { correct: 0, total: 0 },
    analisis_tka: { correct: 0, total: 0 },
    rapor_pbd: { correct: 0, total: 0 },
    strategi_kelas: { correct: 0, total: 0 },
  };

  let correctCount = 0;

  for (const q of questions) {
    domainAccumulator[q.domain].total += 1;
    if (answers[q.id] === q.correctIndex) {
      correctCount += 1;
      domainAccumulator[q.domain].correct += 1;
    }
  }

  const domainScores = {} as Record<CompetencyDomain, DomainScoreBreakdown>;
  (Object.keys(domainAccumulator) as CompetencyDomain[]).forEach((domain) => {
    const { correct, total } = domainAccumulator[domain];
    domainScores[domain] = {
      correct,
      total,
      percentage: total > 0 ? Math.round((correct / total) * 100) : 0,
    };
  });

  const score =
    questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;

  return {
    type,
    completedAt: new Date().toISOString(),
    answers,
    score,
    correctCount,
    totalCount: questions.length,
    domainScores,
  };
}

export function calculateNGain(preScore: number, postScore: number): {
  delta: number;
  nGain: number;
  category: string;
} {
  const delta = postScore - preScore;
  if (preScore >= 100) {
    return {
      delta,
      nGain: postScore === 100 ? 1 : 0,
      category: postScore === 100 ? 'Tinggi (Maksimal)' : 'Perlu Penguatan',
    };
  }
  const nGain = (postScore - preScore) / (100 - preScore);
  let category = 'Rendah';
  if (delta <= 0) {
    category = delta === 0 ? 'Stabil (Belum Naik)' : 'Menurun (Perlu Review)';
  } else if (nGain >= 0.7) {
    category = 'Tinggi';
  } else if (nGain >= 0.3) {
    category = 'Sedang';
  }
  return {
    delta,
    nGain: Number(nGain.toFixed(2)),
    category,
  };
}

export function getScoreCategory(score: number): {
  label: string;
  tone: 'baik' | 'sedang' | 'kurang';
} {
  if (score >= 75) return { label: 'Cakap', tone: 'baik' };
  if (score >= 50) return { label: 'Berkembang', tone: 'sedang' };
  return { label: 'Perlu Penguatan', tone: 'kurang' };
}

export function generateFollowUpRecommendations(
  pretest: TestAttempt | null,
  posttest: TestAttempt | null
): FollowUpRecommendation {
  const reference = posttest ?? pretest;
  if (!reference) {
    return {
      levelTitle: 'Mulai Pemetaan Kompetensi Awal',
      levelSummary:
        'Selesaikan Pretest terlebih dahulu untuk memetakan kompetensi awal Anda dalam menganalisis data TKA dan Rapor Pendidikan.',
      weakestDomains: ['struktur', 'analisis_tka'],
      personalStudyActions: [
        'Buka tautan Pretest dan kerjakan 8 soal pemetaan awal dalam waktu ~10 menit.',
        'Pelajari Modul 1 hingga Modul 4 sesuai kebutuhan fokus literasi atau numerasi.',
      ],
      classroomActions: [
        'Siapkan satu sampel hasil asesmen diagnostik/TKA kelas Anda untuk bahan praktik bedah butir.',
      ],
      kombelActions: [
        'Bagikan tautan Pretest ke rekan guru satu fase/Kombel agar bisa berdiskusi bersama.',
      ],
    };
  }

  const domains = Object.keys(reference.domainScores) as CompetencyDomain[];
  const sortedWeak = [...domains].sort(
    (a, b) => reference.domainScores[a].percentage - reference.domainScores[b].percentage
  );
  const weakDomains = sortedWeak.filter(
    (d) => reference.domainScores[d].percentage < 75
  );
  const targetDomains =
    weakDomains.length > 0 ? weakDomains.slice(0, 2) : [sortedWeak[0]];

  const domainSpecificPersonal: Record<CompetencyDomain, string> = {
    struktur:
      'Review Modul 1 untuk membedakan peran TKA (diagnostik individu/kelas) dan Rapor Pendidikan (evaluasi mutu sekolah) serta 3 level kognitif literasi.',
    analisis_tka:
      'Praktikkan Simulasi Analisis TKA di Modul 2 dengan mengklasifikasikan nilai siswa kelas Anda ke 3 kelompok kesiapan (Intervensi Khusus, Dasar, Cakap).',
    rapor_pbd:
      'Ulangi Simulasi Siklus IRB (Identifikasi–Refleksi–Benahi) di Modul 3 untuk menelusuri keterkaitan skor A.1/A.2 dengan akar masalah pada indikator D.1/D.2.',
    strategi_kelas:
      'Pelajari Playbook Strategi Kelas di Modul 4, khususnya penerapan pengatur grafis teks informasi dan pendekatan CPA untuk konsep pecahan/geometri.',
  };

  const domainSpecificClassroom: Record<CompetencyDomain, string> = {
    struktur:
      'Susun pemetaan kompetensi dasar kelas berdasarkan 4 domain numerasi dan 2 jenis teks literasi (informasi & sastra) untuk semester berjalan.',
    analisis_tka:
      'Pilih 3 soal asesmen yang paling banyak dijawab salah siswa minggu lalu, analisis pengecohnya, lalu kelompokkan siswa untuk bimbingan 15 menit.',
    rapor_pbd:
      'Ambil 1 sub-indikator Rapor Pendidikan sekolah yang berwarna kuning/merah dan tuliskan 2 langkah Benahi konkret pada rencana pembelajaran mingguan.',
    strategi_kelas:
      'Terapkan rutinitas membaca teks informasi dengan peta konsep serta gunakan benda konkret (kertas lipat/balok hitung) saat mengenalkan topik numerasi baru.',
  };

  const score = reference.score;
  const gain = pretest && posttest ? posttest.score - pretest.score : null;

  let levelTitle = 'Siap Menjadi Penggerak Penguatan Lit-Num di Kombel';
  let levelSummary =
    'Penguasaan Anda dalam membaca data TKA, menyusun siklus IRB Rapor Pendidikan, dan merancang strategi kelas SD sudah sangat baik.';

  if (score < 60) {
    levelTitle = 'Prioritas Pendalaman Analisis Data & Siklus IRB';
    levelSummary =
      'Masih ada beberapa konsep inti dalam analisis butir TKA atau refleksi Rapor Pendidikan yang perlu diperkuat melalui praktik ulang modul simulasi.';
  } else if (score < 80) {
    levelTitle = 'Tahap Penguatan & Penerapan Berdiferensiasi';
    levelSummary =
      'Pemahaman dasar Anda sudah terbentuk baik' +
      (gain !== null && gain > 0 ? ` dengan peningkatan +${gain} poin` : '') +
      '. Langkah selanjutnya adalah memantapkan aspek yang masih di bawah 75% langsung di kelas.';
  } else if (gain !== null && gain > 0) {
    levelTitle = `Peningkatan Signifikan (+${gain} Poin) · Siap Praktik Nyata`;
    levelSummary =
      'Anda berhasil menguasai alur analisis TKA hingga perancangan tindak lanjut Rapor Pendidikan secara komprehensif dan siap berbagi praktik baik.';
  }

  const kombelActions: string[] = [];
  if (score >= 75) {
    kombelActions.push(
      'Bagikan ringkasan hasil dan contoh pengelompokan kesiapan siswa kelas Anda pada pertemuan Komunitas Belajar (Kombel/KKG) berikutnya.'
    );
    kombelActions.push(
      'Lakukan telaah sejawat (peer review) modul ajar literasi/numerasi bersama rekan guru paralel kelas.'
    );
  } else {
    kombelActions.push(
      'Bawa 1 lembar hasil asesmen siswa kelas Anda ke sesi Kombel untuk mempraktikkan analisis pengecoh bersama rekan sejawat.'
    );
    kombelActions.push(
      'Diskusikan hasil Rapor Pendidikan sekolah pada indikator A.1 & A.2 bersama Kepala Sekolah dan tim PBD sekolah.'
    );
  }

  return {
    levelTitle,
    levelSummary,
    weakestDomains: targetDomains,
    personalStudyActions: targetDomains.map((d) => domainSpecificPersonal[d]),
    classroomActions: targetDomains.map((d) => domainSpecificClassroom[d]),
    kombelActions,
  };
}

export function buildSummaryClipboardText(
  profile: TeacherProfile,
  pretest: TestAttempt | null,
  posttest: TestAttempt | null,
  rec: FollowUpRecommendation
): string {
  const teacherName = profile.name.trim() || '(Belum diisi)';
  const schoolName = profile.school.trim() || '(Belum diisi)';
  const kombelName = profile.kombel.trim() || '-';
  const todayStr = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  const preScoreText = pretest ? `${pretest.score}/100 (${pretest.correctCount}/${pretest.totalCount} benar)` : 'Belum dikerjakan';
  const postScoreText = posttest ? `${posttest.score}/100 (${posttest.correctCount}/${posttest.totalCount} benar)` : 'Belum dikerjakan';

  let deltaLine = 'Menunggu penyelesaian Pretest & Post-Test';
  if (pretest && posttest) {
    const { delta, nGain, category } = calculateNGain(pretest.score, posttest.score);
    const sign = delta > 0 ? '+' : '';
    deltaLine = `${sign}${delta} poin (N-Gain: ${nGain} · Kategori: ${category})`;
  }

  const refAttempt = posttest ?? pretest;
  const domainLines = refAttempt
    ? (Object.keys(DOMAIN_META) as CompetencyDomain[])
        .map((domain) => {
          const preD = pretest?.domainScores[domain]?.percentage;
          const postD = posttest?.domainScores[domain]?.percentage;
          if (preD !== undefined && postD !== undefined) {
            const diff = postD - preD;
            const sign = diff > 0 ? '+' : '';
            return `- ${DOMAIN_META[domain].shortLabel}: Pretest ${preD}% -> Post-Test ${postD}% (${sign}${diff}%)`;
          }
          const val = refAttempt.domainScores[domain]?.percentage ?? 0;
          return `- ${DOMAIN_META[domain].shortLabel}: ${val}%`;
        })
        .join('\n')
    : '- Belum ada rincian domain.';

  const actionsText = [
    ...rec.personalStudyActions.map((a) => `• [Mandiri] ${a}`),
    ...rec.classroomActions.map((a) => `• [Praktik Kelas] ${a}`),
    ...rec.kombelActions.map((a) => `• [Kombel] ${a}`),
  ].join('\n');

  const portalUrl = buildDirectLink('beranda');

  return [
    'RINGKASAN BUKTI BELAJAR GURU SD',
    'Penguatan Literasi & Numerasi: Analisis Hasil TKA dan Rapor Pendidikan',
    '========================================',
    `Nama Guru     : ${teacherName}`,
    `Satuan Pend.  : ${schoolName}`,
    `Fase / Kelas  : ${profile.gradePhase}`,
    `Kombel / KKG  : ${kombelName}`,
    `Tanggal       : ${todayStr}`,
    '',
    'CAPAIAN EVALUASI',
    `• Skor Pretest          : ${preScoreText}`,
    `• Skor Post-Test        : ${postScoreText}`,
    `• Selisih Peningkatan   : ${deltaLine}`,
    '',
    'RINCIAN PENGUASAAN PER ASPEK',
    domainLines,
    '',
    `REKOMENDASI TINDAK LANJUT (${rec.levelTitle})`,
    actionsText,
    '',
    `Tautan Media Belajar: ${portalUrl}`,
  ].join('\n');
}
