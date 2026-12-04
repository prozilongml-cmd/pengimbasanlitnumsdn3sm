import React, { useState } from 'react';
import { Check, Copy, ExternalLink, X } from 'lucide-react';
import { SectionId } from '../types/learning';
import { buildDirectLink, copyTextToClipboard } from '../utils/storageAndLinks';

interface ShareLinksModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (section: SectionId) => void;
}

const LINK_ITEMS: {
  section: SectionId;
  title: string;
  description: string;
}[] = [
  {
    section: 'pretest',
    title: 'Tautan Pretest Guru SD',
    description: 'Akses langsung ke 8 soal pemetaan kompetensi awal (sebelum belajar materi).',
  },
  {
    section: 'materi',
    title: 'Tautan Materi & Simulasi TKA–Rapor Pendidikan',
    description: 'Akses langsung ke 4 modul interaktif analisis hasil TKA & siklus IRB.',
  },
  {
    section: 'posttest',
    title: 'Tautan Post-Test Guru SD',
    description: 'Akses langsung ke 8 soal evaluasi akhir setelah mempelajari modul.',
  },
  {
    section: 'hasil',
    title: 'Tautan Perbandingan Skor & Ringkasan Hasil',
    description: 'Akses langsung ke grafik Pretest vs Post-Test dan salin bukti belajar.',
  },
];

export const ShareLinksModal: React.FC<ShareLinksModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = async (section: SectionId) => {
    const url = buildDirectLink(section);
    const ok = await copyTextToClipboard(url);
    if (ok) {
      setCopiedKey(section);
      setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
    >
      <div className="w-full max-w-2xl bg-white rounded-xl border border-slate-200 shadow-lg overflow-hidden">
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-slate-200">
          <div>
            <h2
              id="share-modal-title"
              className="text-xl font-display font-bold text-slate-900"
            >
              Tautan Langsung Pretest, Materi & Post-Test
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Salin tautan di bawah ini untuk dibagikan kepada guru di Komunitas Belajar (Kombel), grup WhatsApp KKG, atau Kepala Sekolah.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela tautan"
            className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {LINK_ITEMS.map((item) => {
            const url = buildDirectLink(item.section);
            const isCopied = copiedKey === item.section;

            return (
              <div
                key={item.section}
                className="p-4 rounded-lg border border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {item.description}
                  </p>
                  <p className="mt-2 text-xs font-mono text-slate-500 truncate bg-white px-2.5 py-1.5 rounded border border-slate-200">
                    {url}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate(item.section);
                      onClose();
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Buka</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopy(item.section)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isCopied
                        ? 'bg-emerald-700 text-white'
                        : 'bg-blue-700 text-white hover:bg-blue-800'
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Salin Link</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
