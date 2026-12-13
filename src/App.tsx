import React, { useState, useEffect, useRef } from 'react';
import {
  Menu,
  X,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  BookOpen,
  ClipboardCheck,
  PanelRightClose,
  PanelRightOpen,
  Clock,
  CornerDownLeft,
  Calculator,
} from 'lucide-react';
import { ALL_LESSONS, LESSON_GROUPS } from './chapters';
import { PracticeAndExamView, CategoryFilter } from './components/PracticeAndExamView';
import { MathPrerequisitesView } from './components/MathPrerequisitesView';
import { MATH_TOPICS } from './data/mathFoundations';
import { LessonNavigationProvider } from './context/LessonNavigationContext';

const STORAGE_KEY = 'ml_textbook_active_lesson';
const FONT_SIZE_KEY = 'ml_textbook_font_size';

type AppSection = 'book' | 'math' | 'exam';
type FontSizeOption = 'sm' | 'md' | 'lg';

interface HeadingItem {
  id: string;
  text: string;
}

const GROUP_THEME: Record<
  string,
  {
    accentText: string;
    activeItem: string;
    nextBtn: string;
  }
> = {
  foundations: {
    accentText: 'text-blue-700',
    activeItem: 'bg-blue-600 text-white font-semibold',
    nextBtn: 'bg-blue-600 hover:bg-blue-700 text-white',
  },
  'linear-gd': {
    accentText: 'text-sky-700',
    activeItem: 'bg-sky-600 text-white font-semibold',
    nextBtn: 'bg-sky-600 hover:bg-sky-700 text-white',
  },
  'multivariate-normal': {
    accentText: 'text-teal-700',
    activeItem: 'bg-teal-600 text-white font-semibold',
    nextBtn: 'bg-teal-600 hover:bg-teal-700 text-white',
  },
  'probabilistic-ml': {
    accentText: 'text-violet-700',
    activeItem: 'bg-violet-600 text-white font-semibold',
    nextBtn: 'bg-violet-600 hover:bg-violet-700 text-white',
  },
  'perceptron-theory': {
    accentText: 'text-cyan-700',
    activeItem: 'bg-cyan-600 text-white font-semibold',
    nextBtn: 'bg-cyan-600 hover:bg-cyan-700 text-white',
  },
  'bayesian-density': {
    accentText: 'text-amber-700',
    activeItem: 'bg-amber-600 text-white font-semibold',
    nextBtn: 'bg-amber-600 hover:bg-amber-700 text-white',
  },
  'regression-deep-dive': {
    accentText: 'text-rose-700',
    activeItem: 'bg-rose-600 text-white font-semibold',
    nextBtn: 'bg-rose-600 hover:bg-rose-700 text-white',
  },
  'basis-regularization-bias-variance': {
    accentText: 'text-emerald-700',
    activeItem: 'bg-emerald-600 text-white font-semibold',
    nextBtn: 'bg-emerald-600 hover:bg-emerald-700 text-white',
  },
  'probabilistic-regression-bayesian': {
    accentText: 'text-indigo-700',
    activeItem: 'bg-indigo-600 text-white font-semibold',
    nextBtn: 'bg-indigo-600 hover:bg-indigo-700 text-white',
  },
  'linear-classifiers-perceptron-lda': {
    accentText: 'text-fuchsia-700',
    activeItem: 'bg-fuchsia-600 text-white font-semibold',
    nextBtn: 'bg-fuchsia-600 hover:bg-fuchsia-700 text-white',
  },
  'svm-and-kernel-methods': {
    accentText: 'text-orange-700',
    activeItem: 'bg-orange-600 text-white font-semibold',
    nextBtn: 'bg-orange-600 hover:bg-orange-700 text-white',
  },
  'decision-trees': {
    accentText: 'text-green-700',
    activeItem: 'bg-green-600 text-white font-semibold',
    nextBtn: 'bg-green-600 hover:bg-green-700 text-white',
  },
  'instance-based': {
    accentText: 'text-purple-700',
    activeItem: 'bg-purple-600 text-white font-semibold',
    nextBtn: 'bg-purple-600 hover:bg-purple-700 text-white',
  },
  'feature-selection': {
    accentText: 'text-pink-700',
    activeItem: 'bg-pink-600 text-white font-semibold',
    nextBtn: 'bg-pink-600 hover:bg-pink-700 text-white',
  },
};

export default function App() {
  const [section, setSection] = useState<AppSection>('book');
  const [examInitialCategory, setExamInitialCategory] = useState<CategoryFilter>('all');
  const [activeMathTopicId, setActiveMathTopicId] = useState<string>(MATH_TOPICS[0].id);

  const [activeId, setActiveId] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && ALL_LESSONS.some((l) => l.id === saved)) {
        return saved;
      }
    } catch {
      // Ignore storage read errors
    }
    return ALL_LESSONS[0].id;
  });

  const [fontSize, setFontSize] = useState<FontSizeOption>(() => {
    try {
      const saved = localStorage.getItem(FONT_SIZE_KEY);
      if (saved === 'sm' || saved === 'md' || saved === 'lg') return saved;
    } catch {
      // Ignore
    }
    return 'md';
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [focusMode, setFocusMode] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [headings, setHeadings] = useState<HeadingItem[]>([]);
  const [readMinutes, setReadMinutes] = useState<number>(5);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(() => {
    const initialLesson = ALL_LESSONS.find((l) => l.id === activeId) ?? ALL_LESSONS[0];
    return { [initialLesson.groupId]: true };
  });

  const contentTopRef = useRef<HTMLDivElement>(null);
  const articleBodyRef = useRef<HTMLDivElement>(null);

  const currentIndex = ALL_LESSONS.findIndex((l) => l.id === activeId);
  const activeLesson = ALL_LESSONS[currentIndex] ?? ALL_LESSONS[0];
  const prevLesson = currentIndex > 0 ? ALL_LESSONS[currentIndex - 1] : null;
  const nextLesson =
    currentIndex < ALL_LESSONS.length - 1 ? ALL_LESSONS[currentIndex + 1] : null;

  const groupTheme = GROUP_THEME[activeLesson.groupId] ?? GROUP_THEME.foundations;

  useEffect(() => {
    setExpandedGroups((prev) =>
      prev[activeLesson.groupId] ? prev : { ...prev, [activeLesson.groupId]: true }
    );
  }, [activeLesson.groupId]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, activeLesson.id);
    } catch {
      // Ignore
    }
  }, [activeLesson.id]);

  useEffect(() => {
    try {
      localStorage.setItem(FONT_SIZE_KEY, fontSize);
    } catch {
      // Ignore
    }
  }, [fontSize]);

  useEffect(() => {
    if (section !== 'book' || !articleBodyRef.current) return;
    const container = articleBodyRef.current;
    const h2Els = Array.from(container.querySelectorAll('h2'));
    const extracted: HeadingItem[] = h2Els.map((el, idx) => {
      const id = `sec-${activeLesson.id}-${idx}`;
      el.id = id;
      el.classList.add('scroll-mt-20');
      const clone = el.cloneNode(true) as HTMLElement;
      clone.querySelectorAll('.katex-mathml').forEach((node) => node.remove());
      const cleanText = (clone.textContent ?? '').replace(/\s+/g, ' ').trim();
      return { id, text: cleanText };
    });
    setHeadings(extracted);

    const words = (container.innerText || '').trim().split(/\s+/).length;
    setReadMinutes(Math.max(3, Math.ceil(words / 160)));
  }, [activeLesson.id, section]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      if (total <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [activeLesson.id, section]);

  const selectLesson = (id: string) => {
    setSection('book');
    setActiveId(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    contentTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openPracticeForGroup = (groupId: CategoryFilter) => {
    setExamInitialCategory(groupId);
    setSection('exam');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openMathTopic = (topicId?: string) => {
    if (topicId && MATH_TOPICS.some((t) => t.id === topicId)) {
      setActiveMathTopicId(topicId);
    }
    setSection('math');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toPersianDigits = (n: number) => n.toLocaleString('fa-IR');

  const proseSizeClass =
    fontSize === 'sm'
      ? 'text-[14.5px]'
      : fontSize === 'lg'
      ? 'text-[17.5px]'
      : 'text-[15.5px]';

  const renderBidiTitle = (title: string) => {
    const parts = title.split(/(\([A-Za-z0-9\s\-]+\))/g);
    return parts.map((part, idx) =>
      /^\([A-Za-z0-9\s\-]+\)$/.test(part) ? (
        <span key={idx} dir="ltr" className="inline-block">
          {part}
        </span>
      ) : (
        <React.Fragment key={idx}>{part}</React.Fragment>
      )
    );
  };

  const toggleGroup = (groupId: string) => {
    setExpandedGroups((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  const allGroupsExpanded = LESSON_GROUPS.every((g) => Boolean(expandedGroups[g.id]));

  const toggleAllGroups = () => {
    if (allGroupsExpanded) {
      setExpandedGroups({});
    } else {
      const next: Record<string, boolean> = {};
      LESSON_GROUPS.forEach((g) => {
        next[g.id] = true;
      });
      setExpandedGroups(next);
    }
  };

  const SidebarList = (
    <nav aria-label="فهرست درس‌ها" className="space-y-3 py-1">
      <div className="flex items-center justify-between gap-2 px-1 pb-2 border-b border-slate-100">
        <span className="text-xs font-semibold text-slate-500">
          فصل‌های کتاب ({toPersianDigits(LESSON_GROUPS.length)} بخش)
        </span>
        <button
          type="button"
          onClick={toggleAllGroups}
          className="text-xs font-semibold text-blue-700 hover:text-blue-900 hover:bg-blue-50 px-2 py-1 rounded-md transition-colors cursor-pointer"
        >
          {allGroupsExpanded ? 'جمع کردن همه' : 'باز کردن همه'}
        </button>
      </div>

      <div className="space-y-2.5">
        {LESSON_GROUPS.map((group) => {
          const groupLessons = ALL_LESSONS.filter((l) => l.groupId === group.id);
          const theme = GROUP_THEME[group.id] ?? GROUP_THEME.foundations;
          const isExpanded = Boolean(expandedGroups[group.id]);
          const hasActiveLesson = activeLesson.groupId === group.id;

          return (
            <div
              key={group.id}
              className={`rounded-xl border transition-colors ${
                hasActiveLesson
                  ? 'border-slate-300 bg-slate-50/60'
                  : 'border-slate-200/80 bg-white'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleGroup(group.id)}
                aria-expanded={isExpanded}
                className="w-full flex items-center justify-between gap-2 px-3 py-2.5 text-right rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <span className={`text-[14.5px] font-extrabold leading-snug ${theme.accentText}`}>
                  {group.title}
                </span>
                <span className="flex items-center gap-1.5 shrink-0 text-slate-400">
                  <span className="text-[11px] font-semibold tabular-nums text-slate-500">
                    {toPersianDigits(groupLessons.length)}
                  </span>
                  {isExpanded ? (
                    <ChevronDown className="w-4 h-4 text-slate-500" />
                  ) : (
                    <ChevronLeft className="w-4 h-4 text-slate-400" />
                  )}
                </span>
              </button>

              {isExpanded && (
                <ul className="px-2.5 pb-2.5 pt-1 mr-2 border-r-2 border-slate-200/80 space-y-1">
                  {groupLessons.map((lesson) => {
                    const isActive = lesson.id === activeLesson.id;
                    return (
                      <li key={lesson.id}>
                        <button
                          type="button"
                          onClick={() => selectLesson(lesson.id)}
                          className={`w-full text-right px-3 py-1.5 rounded-lg text-[13.5px] transition-colors cursor-pointer ${
                            isActive
                              ? theme.activeItem
                              : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                          }`}
                        >
                          <span className="leading-relaxed">{renderBidiTitle(lesson.title)}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </nav>
  );

  return (
    <LessonNavigationProvider goToLesson={selectLesson} goToMathTopic={openMathTopic}>
    <div dir="rtl" className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col">
      {/* Top Header Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200 px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        {section === 'book' && (
          <div
            className="absolute bottom-0 right-0 h-[2.5px] bg-blue-600 transition-all duration-150"
            style={{ width: `${scrollProgress}%` }}
            aria-hidden="true"
          />
        )}

        <div className="flex items-center gap-3 min-w-0">
          {section === 'book' && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden inline-flex items-center justify-center p-1.5 rounded-lg text-slate-700 hover:bg-slate-100"
              aria-label="باز کردن فهرست درس‌ها"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setSection('book')}
            className="flex items-center gap-2.5 text-lg font-bold text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-blue-600 text-white">
              <BookOpen className="w-4 h-4" />
            </span>
            <span>مبانی یادگیری ماشین</span>
          </button>
        </div>

        <nav className="flex items-center gap-2 shrink-0 flex-wrap">
          <button
            type="button"
            onClick={() => setSection('book')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              section === 'book'
                ? 'bg-slate-900 text-white'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>کتاب درسی</span>
          </button>
          <button
            type="button"
            onClick={() => openMathTopic()}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              section === 'math'
                ? 'bg-indigo-600 text-white'
                : 'bg-indigo-50 text-indigo-800 border border-indigo-200 hover:bg-indigo-100'
            }`}
          >
            <Calculator className="w-4 h-4" />
            <span>ریاضیات پایه</span>
          </button>
          <button
            type="button"
            onClick={() => openPracticeForGroup('all')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              section === 'exam'
                ? 'bg-emerald-600 text-white'
                : 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
            }`}
          >
            <ClipboardCheck className="w-4 h-4" />
            <span>نمونه سؤال و آزمون</span>
          </button>
        </nav>
      </header>

      {/* Main Area */}
      {section === 'exam' ? (
        <main className="flex-1">
          <PracticeAndExamView initialCategory={examInitialCategory} />
        </main>
      ) : section === 'math' ? (
        <MathPrerequisitesView
          activeTopicId={activeMathTopicId}
          onSelectTopic={setActiveMathTopicId}
          returnLessonTitle={activeLesson.title}
          onReturnToBook={() => selectLesson(activeLesson.id)}
        />
      ) : (
        <div className="flex-1 flex flex-col lg:flex-row">
          {/* Mobile Drawer */}
          {mobileMenuOpen && (
            <div className="fixed inset-0 z-50 lg:hidden flex">
              <div
                className="fixed inset-0 bg-slate-900/40"
                onClick={() => setMobileMenuOpen(false)}
                aria-hidden="true"
              />
              <aside className="relative w-76 max-w-[85vw] h-full bg-white border-l border-slate-200 overflow-y-auto p-4 z-10 shadow-xl">
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200">
                  <span className="text-sm font-bold text-slate-700">فهرست درس‌ها</span>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100"
                    aria-label="بستن فهرست"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                {SidebarList}
              </aside>
            </div>
          )}

          {/* Right Sidebar (Desktop) */}
          {!focusMode && (
            <aside className="hidden lg:block w-76 xl:w-80 shrink-0 border-l border-slate-200 bg-white">
              <div className="sticky top-[61px] h-[calc(100vh-61px)] overflow-y-auto p-5">
                {SidebarList}
              </div>
            </aside>
          )}

          {/* Main Lesson Content */}
          <main className="flex-1 min-w-0">
            <div ref={contentTopRef} />
            <article className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-10">
              {/* Study Utility Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6 text-sm text-slate-600">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setFocusMode((f) => !f)}
                    className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium transition-colors cursor-pointer"
                  >
                    {focusMode ? (
                      <>
                        <PanelRightOpen className="w-4 h-4 text-blue-600" />
                        <span>نمایش فهرست</span>
                      </>
                    ) : (
                      <>
                        <PanelRightClose className="w-4 h-4 text-slate-500" />
                        <span>حالت تمرکز مطالعه</span>
                      </>
                    )}
                  </button>

                  <span className="inline-flex items-center gap-1.5 text-slate-600">
                    <Clock className="w-4 h-4 text-blue-600" />
                    <span>زمان مطالعه: حدود {toPersianDigits(readMinutes)} دقیقه</span>
                  </span>
                </div>

                <div className="inline-flex items-center gap-1 p-1 rounded-lg border border-slate-200 bg-white">
                  <span className="px-2 text-xs font-medium text-slate-500">اندازه متن:</span>
                  {(
                    [
                      { id: 'sm', label: 'کوچک' },
                      { id: 'md', label: 'متوسط' },
                      { id: 'lg', label: 'بزرگ' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFontSize(opt.id)}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                        fontSize === opt.id
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Clean Lesson Header (no harsh gradient background) */}
              <header className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <div className={`text-sm font-semibold mb-2 ${groupTheme.accentText}`}>
                  {LESSON_GROUPS.find((g) => g.id === activeLesson.groupId)?.title}
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
                  {activeLesson.title}
                </h1>

                {headings.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-slate-100">
                    <div className="text-sm font-semibold text-slate-600 mb-3">
                      سرفصل‌های این درس (برای رفتن به هر بخش کلیک کنید):
                    </div>
                    <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {headings.map((h, i) => (
                        <li key={h.id}>
                          <a
                            href={`#${h.id}`}
                            className="group flex items-center justify-between gap-2.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-blue-300 px-3.5 py-2.5 text-[14.5px] text-slate-700 hover:text-blue-700 transition-colors"
                          >
                            <span className="flex items-baseline gap-2 min-w-0">
                              <span className="text-sm font-bold text-blue-600 tabular-nums shrink-0">
                                {toPersianDigits(i + 1)}.
                              </span>
                              <span className="leading-relaxed">{h.text}</span>
                            </span>
                            <CornerDownLeft className="w-4 h-4 text-slate-400 group-hover:text-blue-600 shrink-0 transition-colors" />
                          </a>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </header>

              {/* Lesson Prose + Inline Interactive Figures */}
              <div
                ref={articleBodyRef}
                className={`lesson-prose rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10 ${proseSizeClass}`}
              >
                {activeLesson.content()}
              </div>

              {/* End-of-Lesson Summary & Key Points (clean white surface, no loud yellow fill) */}
              {activeLesson.summaryPoints.length > 0 && (
                <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-100">
                    <h2 className="text-xl font-bold text-slate-900">
                      جمع‌بندی و نکات
                    </h2>
                    <button
                      type="button"
                      onClick={() =>
                        openPracticeForGroup(activeLesson.groupId as CategoryFilter)
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-sm font-semibold transition-colors cursor-pointer"
                    >
                      حل نمونه سؤال‌های این بخش
                    </button>
                  </div>
                  <ul className="list-disc pr-5 space-y-2.5 text-[15px] text-slate-700 leading-8">
                    {activeLesson.summaryPoints.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Bottom Navigation: Previous & Next Lesson */}
              <footer className="mt-10 pt-4 flex items-center justify-between gap-4">
                {prevLesson ? (
                  <button
                    type="button"
                    onClick={() => selectLesson(prevLesson.id)}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50/40 text-base text-slate-800 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4 text-blue-600 shrink-0" />
                    <div className="text-right">
                      <div className="text-xs text-slate-500">درس قبلی</div>
                      <div className="font-semibold text-[15px]">{prevLesson.title}</div>
                    </div>
                  </button>
                ) : (
                  <div />
                )}

                {nextLesson ? (
                  <button
                    type="button"
                    onClick={() => selectLesson(nextLesson.id)}
                    className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-base transition-colors cursor-pointer ${groupTheme.nextBtn}`}
                  >
                    <div className="text-left">
                      <div className="text-xs text-white/85">درس بعدی</div>
                      <div className="font-bold text-[15px]">{nextLesson.title}</div>
                    </div>
                    <ChevronLeft className="w-4 h-4 text-white shrink-0" />
                  </button>
                ) : (
                  <div />
                )}
              </footer>
            </article>
          </main>
        </div>
      )}
    </div>
    </LessonNavigationProvider>
  );
}
