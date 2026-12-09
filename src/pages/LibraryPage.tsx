import { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  Scale,
  Search,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { CURRICULUM_MODULES } from '../data/curriculum';
import { fetchSubmissions, submitCaseAnswer } from '../lib/dataStore';
import type { SubmissionRecord } from '../types';

export function LibraryPage() {
  const { user, applyLocalProfileUpdate } = useAuth();
  const [selectedId, setSelectedId] = useState(CURRICULUM_MODULES[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizFeedback, setQuizFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [submissions, setSubmissions] = useState<SubmissionRecord[]>([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!user) return;
    void fetchSubmissions(user.id).then(setSubmissions);
  }, [user]);

  const completedIds = new Set(
    submissions.filter((s) => s.is_correct && s.case_id.startsWith('lib-')).map((s) => s.case_id),
  );

  const filteredModules = CURRICULUM_MODULES.filter((m) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      m.title.toLowerCase().includes(q) ||
      m.subtitle.toLowerCase().includes(q) ||
      m.intro.toLowerCase().includes(q) ||
      m.sources.some(
        (s) => s.institution.toLowerCase().includes(q) || s.document.toLowerCase().includes(q),
      )
    );
  });

  const activeModule =
    CURRICULUM_MODULES.find((m) => m.id === selectedId) ?? CURRICULUM_MODULES[0];

  const handleSelectModule = (id: string) => {
    setSelectedId(id);
    setSelectedOption(null);
    setQuizFeedback(null);
  };

  const handleQuizSubmit = async () => {
    if (selectedOption === null || !user || submitting) return;
    const isCorrect = selectedOption === activeModule.quiz.correctIndex;
    if (!isCorrect) {
      setQuizFeedback({
        ok: false,
        text: 'Bu seçenek tam doğru değil. Yukarıdaki özet ve kaynak tablosunu tekrar gözden geçir.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitCaseAnswer({
        user,
        caseId: activeModule.id,
        answer: 'completed',
        hintsUsed: 0,
      });
      applyLocalProfileUpdate({
        xp: res.total_xp,
        level: res.level,
        rank_title: res.rank_title,
        badges: res.badges,
      });
      const updated = await fetchSubmissions(user.id);
      setSubmissions(updated);
      setQuizFeedback({
        ok: true,
        text:
          res.xp_earned > 0
            ? `${activeModule.quiz.explanation} (+${res.xp_earned} XP ve "${activeModule.badgeReward}" rozeti eklendi!)`
            : `${activeModule.quiz.explanation} (Bu modülü daha önce tamamladın.)`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Üst Başlık */}
      <div className="rounded-2xl border border-cyan-500/25 bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/35 p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 px-2.5 py-0.5 rounded-full">
            <BookOpen className="w-3.5 h-3.5" />
            Resmi Kurum Doktrinleri &amp; Hukuki Uyumluluk
          </div>
          <h1 className="text-2xl font-bold text-white">OSINT Eğitim Kütüphanesi</h1>
          <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
            ODNI/CIA, NATO, USOM, Europol SIRIUS, ENISA, CISA, Berkeley Protokolü ve KVKK/TCK/FSEK
            çerçevelerinden derlenmiş özgün Türkçe ders modülleri ve pekiştirme soruları.
          </p>
        </div>

        <div className="rounded-xl bg-slate-950/85 border border-slate-800 px-4 py-3 text-xs space-y-1">
          <div className="text-slate-400">Okuma İlerlemesi</div>
          <div className="font-mono font-bold text-cyan-300 text-sm">
            {completedIds.size} / {CURRICULUM_MODULES.length} Modül Tamamlandı
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Sol Menü: Modül Listesi */}
        <aside className="lg:col-span-4 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Kurum veya konu ara (USOM, ENISA, KVKK...)"
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="space-y-2">
            {filteredModules.map((mod) => {
              const active = mod.id === activeModule.id;
              const done = completedIds.has(mod.id);
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => handleSelectModule(mod.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition cursor-pointer space-y-1.5 ${
                    active
                      ? 'bg-cyan-500/15 border-cyan-500/50 text-white'
                      : 'bg-slate-900/75 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-cyan-300">MODÜL 0{mod.number}</span>
                    {done ? (
                      <span className="text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Tamamlandı
                      </span>
                    ) : (
                      <span className="text-slate-400">+{mod.xpReward} XP</span>
                    )}
                  </div>
                  <p className="text-sm font-bold leading-snug">{mod.title}</p>
                  <p className="text-xs text-slate-400 line-clamp-2">{mod.subtitle}</p>
                </button>
              );
            })}
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-[11px] text-slate-400 space-y-1.5 leading-relaxed">
            <p className="font-semibold text-slate-300 flex items-center gap-1.5">
              <Scale className="w-3.5 h-3.5 text-amber-400" />
              Telif &amp; Etik Notu (5846 FSEK m. 35)
            </p>
            <p>
              Bu kütüphanedeki içerikler ilgili kurum raporlarının tam kopyası değil, özgün Türkçe
              eğitim özetleridir; her modülde resmi kaynağa açık atıf verilmektedir.
            </p>
          </div>
        </aside>

        {/* Sağ İçerik: Seçili Ders Modülü */}
        <article className="lg:col-span-8 rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-6">
          <header className="border-b border-slate-800 pb-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <span className="text-cyan-400">MODÜL 0{activeModule.number}</span>
              <div className="flex items-center gap-3 text-slate-400">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />~{activeModule.readingMinutes} dk okuma
                </span>
                <span className="text-emerald-400 font-semibold">+{activeModule.xpReward} XP</span>
              </div>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">{activeModule.title}</h2>
            <p className="text-sm text-slate-300 leading-relaxed">{activeModule.intro}</p>
          </header>

          {/* Kaynaklar Tablosu */}
          <section className="space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Temel Kurumsal Kaynaklar ve Yayın Dönemleri
            </h3>
            <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900 text-slate-400">
                  <tr>
                    <th className="py-2.5 px-3">Kurum</th>
                    <th className="py-2.5 px-3">Belge / Çerçeve</th>
                    <th className="py-2.5 px-3">Dönem</th>
                    <th className="py-2.5 px-3">Kapsam</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {activeModule.sources.map((src) => (
                    <tr key={src.document} className="hover:bg-slate-900/60">
                      <td className="py-2.5 px-3 font-semibold text-slate-200 align-top">
                        {src.institution}
                      </td>
                      <td className="py-2.5 px-3 text-cyan-300 align-top">
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-start gap-1 hover:underline"
                        >
                          <span>{src.document}</span>
                          <ExternalLink className="w-3 h-3 shrink-0 mt-0.5" />
                        </a>
                      </td>
                      <td className="py-2.5 px-3 font-mono text-[11px] text-amber-300 align-top">
                        {src.period}
                      </td>
                      <td className="py-2.5 px-3 text-slate-400 align-top">{src.focus}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Okunabilir Ders Bölümleri */}
          <section className="space-y-4">
            {activeModule.sections.map((sec) => (
              <div
                key={sec.heading}
                className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2.5"
              >
                <h3 className="text-base font-bold text-emerald-300">{sec.heading}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{sec.summary}</p>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300 list-disc pl-5">
                  {sec.bullets.map((b, i) => (
                    <li key={i} className="leading-relaxed">
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* Modül Sonu Pekiştirme Sorusu */}
          <section className="p-5 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Modül Pekiştirme Kontrolü
              </h3>
              <span className="text-xs font-mono text-amber-300 flex items-center gap-1">
                <Award className="w-3.5 h-3.5" />
                {activeModule.badgeReward} (+{activeModule.xpReward} XP)
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-200">{activeModule.quiz.question}</p>

            <div className="space-y-2">
              {activeModule.quiz.options.map((opt, idx) => (
                <label
                  key={idx}
                  className={`flex items-start gap-2.5 p-3 rounded-xl border text-xs cursor-pointer transition ${
                    selectedOption === idx
                      ? 'bg-cyan-500/15 border-cyan-500/50 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <input
                    type="radio"
                    name={`quiz-${activeModule.id}`}
                    checked={selectedOption === idx}
                    onChange={() => setSelectedOption(idx)}
                    className="mt-0.5 accent-emerald-500"
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>

            <button
              type="button"
              disabled={selectedOption === null || submitting}
              onClick={() => void handleQuizSubmit()}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-xs font-semibold text-white cursor-pointer"
            >
              {submitting ? 'Kaydediliyor...' : 'Modülü Tamamla ve Cevabı Kontrol Et'}
            </button>

            {quizFeedback && (
              <div
                className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
                  quizFeedback.ok
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200'
                    : 'bg-rose-500/15 border-rose-500/40 text-rose-200'
                }`}
              >
                {quizFeedback.ok ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span>{quizFeedback.text}</span>
              </div>
            )}
          </section>
        </article>
      </div>
    </div>
  );
}
