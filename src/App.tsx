import { useEffect, useState } from 'react';
import { HeroOverview } from './components/HeroOverview';
import { InteractiveMaterial } from './components/InteractiveMaterial';
import { Navbar } from './components/Navbar';
import { QuizRunner } from './components/QuizRunner';
import { ResultsDashboard } from './components/ResultsDashboard';
import { ShareLinksModal } from './components/ShareLinksModal';
import { POSTTEST_QUESTIONS, PRETEST_QUESTIONS } from './data/learningContent';
import { SectionId, TeacherProfile, TestAttempt } from './types/learning';
import {
  clearTestAttempt,
  getInitialSectionFromUrl,
  loadCompletedModules,
  loadTeacherProfile,
  loadTestAttempt,
  saveCompletedModules,
  saveTeacherProfile,
  saveTestAttempt,
  syncSectionToUrl,
} from './utils/storageAndLinks';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>(() =>
    getInitialSectionFromUrl()
  );
  const [profile, setProfile] = useState<TeacherProfile>(() =>
    loadTeacherProfile()
  );
  const [pretest, setPretest] = useState<TestAttempt | null>(() =>
    loadTestAttempt('pretest')
  );
  const [posttest, setPosttest] = useState<TestAttempt | null>(() =>
    loadTestAttempt('posttest')
  );
  const [completedModules, setCompletedModules] = useState<number[]>(() =>
    loadCompletedModules()
  );
  const [isShareOpen, setIsShareOpen] = useState(false);

  // Listen to browser back/forward or manual URL hash changes
  useEffect(() => {
    const handlePopState = () => {
      setActiveSection(getInitialSectionFromUrl());
    };
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  const handleNavigate = (section: SectionId) => {
    setActiveSection(section);
    syncSectionToUrl(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateProfile = (next: TeacherProfile) => {
    setProfile(next);
    saveTeacherProfile(next);
  };

  const handleSubmitAttempt = (attempt: TestAttempt) => {
    saveTestAttempt(attempt);
    if (attempt.type === 'pretest') {
      setPretest(attempt);
    } else {
      setPosttest(attempt);
    }
  };

  const handleRetake = (type: 'pretest' | 'posttest') => {
    clearTestAttempt(type);
    if (type === 'pretest') {
      setPretest(null);
    } else {
      setPosttest(null);
    }
  };

  const handleToggleModuleComplete = (moduleId: number) => {
    setCompletedModules((prev) => {
      const next = prev.includes(moduleId)
        ? prev.filter((id) => id !== moduleId)
        : [...prev, moduleId];
      saveCompletedModules(next);
      return next;
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-slate-900">
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenShareModal={() => setIsShareOpen(true)}
      />

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {activeSection === 'beranda' && (
          <HeroOverview
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            pretest={pretest}
            posttest={posttest}
            completedModules={completedModules}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'materi' && (
          <InteractiveMaterial
            completedModules={completedModules}
            onToggleModuleComplete={handleToggleModuleComplete}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'pretest' && (
          <QuizRunner
            mode="pretest"
            questions={PRETEST_QUESTIONS}
            existingAttempt={pretest}
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onSubmitAttempt={handleSubmitAttempt}
            onRetake={() => handleRetake('pretest')}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'posttest' && (
          <QuizRunner
            mode="posttest"
            questions={POSTTEST_QUESTIONS}
            existingAttempt={posttest}
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onSubmitAttempt={handleSubmitAttempt}
            onRetake={() => handleRetake('posttest')}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'hasil' && (
          <ResultsDashboard
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            pretest={pretest}
            posttest={posttest}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            Ruang LitNum SD · Media Penguatan Analisis Hasil TKA & Rapor Pendidikan Guru SD
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => handleNavigate('pretest')}
              className="hover:text-slate-800 cursor-pointer"
            >
              Link Pretest
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('posttest')}
              className="hover:text-slate-800 cursor-pointer"
            >
              Link Post-Test
            </button>
            <button
              type="button"
              onClick={() => setIsShareOpen(true)}
              className="hover:text-slate-800 cursor-pointer"
            >
              Bagikan Semua Tautan
            </button>
          </div>
        </div>
      </footer>

      <ShareLinksModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
