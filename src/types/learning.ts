export type SectionId = 'beranda' | 'materi' | 'pretest' | 'posttest' | 'hasil';

export type CompetencyDomain =
  | 'struktur'
  | 'analisis_tka'
  | 'rapor_pbd'
  | 'strategi_kelas';

export interface QuizQuestion {
  id: string;
  domain: CompetencyDomain;
  domainLabel: string;
  focusTag: 'Literasi' | 'Numerasi' | 'TKA & Rapor' | 'PBD & Strategi';
  scenario?: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface DomainScoreBreakdown {
  correct: number;
  total: number;
  percentage: number;
}

export interface TestAttempt {
  type: 'pretest' | 'posttest';
  completedAt: string;
  answers: Record<string, number>;
  score: number;
  correctCount: number;
  totalCount: number;
  domainScores: Record<CompetencyDomain, DomainScoreBreakdown>;
}

export interface TeacherProfile {
  name: string;
  school: string;
  gradePhase: string;
  kombel: string;
}

export interface StudentTkaRecord {
  id: string;
  name: string;
  literasiInformasi: number;
  literasiSastra: number;
  numerasiBilangan: number;
  numerasiGeometriData: number;
  overallScore: number;
  commonError: string;
}

export interface RaporIndicator {
  code: string;
  title: string;
  score2025: number;
  score2026: number;
  category: 'Kurang' | 'Sedang' | 'Baik';
  subIndicators: {
    code: string;
    label: string;
    score: number;
    category: 'Kurang' | 'Sedang' | 'Baik';
    rootCauseCode: string;
    rootCauseLabel: string;
    rootCauseScore: number;
    reflectionNote: string;
    benahiActions: string[];
  }[];
}

export interface FollowUpRecommendation {
  levelTitle: string;
  levelSummary: string;
  weakestDomains: CompetencyDomain[];
  personalStudyActions: string[];
  classroomActions: string[];
  kombelActions: string[];
}
