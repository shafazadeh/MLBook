import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronRight, ChevronLeft } from 'lucide-react';
import { ALL_LESSONS, LESSON_GROUPS } from './chapters';

const STORAGE_KEY = 'ml_textbook_active_lesson';

export default function App() {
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

  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const contentTopRef = useRef<HTMLDivElement>(null);

  const currentIndex = ALL_LESSONS.findIndex((l) => l.id === activeId);
  const activeLesson = ALL_LESSONS[currentIndex] ?? ALL_LESSONS[0];
  const prevLesson = currentIndex > 0 ? ALL_LESSONS[currentIndex - 1] : null;
  const nextLesson =
    currentIndex < ALL_LESSONS.length - 1 ? ALL_LESSONS[currentIndex + 1] : null;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, activeLesson.id);
    } catch {
      // Ignore storage write errors
    }
  }, [activeLesson.id]);

  const selectLesson = (id: string) => {
    setActiveId(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    contentTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const toPersianDigits = (n: number) =>
    n.toLocaleString('fa-IR');

  const SidebarList = (
    <nav aria-label="فهرست درس‌ها" className="space-y-6 py-2">
      <div className="px-3 pb-3 border-b border-stone-200">
        <div className="text-base font-bold text-stone-900">
          مبانی یادگیری ماشین
        </div>
        <div className="text-xs text-stone-500 mt-1">
          کتاب آموزشی تعاملی
        </div>
      </div>

      {LESSON_GROUPS.map((group) => {
        const groupLessons = ALL_LESSONS.filter((l) => l.groupId === group.id);
        return (
          <div key={group.id} className="space-y-1.5">
            <div className="px-3 text-xs font-semibold text-stone-500">
              {group.title}
            </div>
            <ul className="space-y-0.5">
              {groupLessons.map((lesson) => {
                const isActive = lesson.id === activeLesson.id;
                return (
                  <li key={lesson.id}>
                    <button
                      type="button"
                      onClick={() => selectLesson(lesson.id)}
                      className={`w-full text-right px-3 py-2 rounded-lg text-sm transition-colors flex items-baseline gap-2 cursor-pointer ${
                        isActive
                          ? 'bg-blue-50 text-blue-800 font-semibold'
                          : 'text-stone-700 hover:bg-stone-100 hover:text-stone-900'
                      }`}
                    >
                      <span
                        className={`text-xs tabular-nums shrink-0 ${
                          isActive ? 'text-blue-600' : 'text-stone-400'
                        }`}
                      >
                        {toPersianDigits(lesson.number)}.
                      </span>
                      <span className="leading-snug">{lesson.title}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </nav>
  );

  return (
    <div dir="rtl" className="min-h-screen bg-[#FAF9F6] text-stone-900 flex flex-col lg:flex-row">
      {/* Mobile Header Bar (only shown on < lg screens for opening TOC drawer) */}
      <div className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-[#FAF9F6]/95 backdrop-blur-xs border-b border-stone-200">
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="inline-flex items-center gap-2 text-sm font-medium text-stone-800 py-1 px-2 rounded-lg hover:bg-stone-100"
          aria-label="باز کردن فهرست درس‌ها"
        >
          <Menu className="w-5 h-5" />
          <span>فهرست مطالب</span>
        </button>
        <span className="text-xs text-stone-500 truncate max-w-[55%]">
          درس {toPersianDigits(activeLesson.number)} · {activeLesson.title}
        </span>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-stone-900/35"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative w-72 max-w-[85vw] h-full bg-[#FAF9F6] border-l border-stone-200 overflow-y-auto p-4 z-10 shadow-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-stone-500">فهرست درس‌ها</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-lg text-stone-600 hover:bg-stone-100"
                aria-label="بستن فهرست"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {SidebarList}
          </aside>
        </div>
      )}

      {/* Section 1: Right Sidebar (Desktop) */}
      <aside className="hidden lg:block w-72 xl:w-80 shrink-0 border-l border-stone-200 bg-[#F6F5F0]">
        <div className="sticky top-0 h-screen overflow-y-auto p-5">
          {SidebarList}
        </div>
      </aside>

      {/* Section 2: Main Interactive Textbook Content */}
      <main className="flex-1 min-w-0">
        <div ref={contentTopRef} />
        <article className="max-w-3xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
          <header className="mb-10 pb-6 border-b border-stone-200">
            <div className="text-xs text-stone-500 mb-2">
              {LESSON_GROUPS.find((g) => g.id === activeLesson.groupId)?.title} · درس{' '}
              {toPersianDigits(activeLesson.number)} از {toPersianDigits(ALL_LESSONS.length)}
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 leading-tight">
              {activeLesson.title}
            </h1>
          </header>

          <div>{activeLesson.content()}</div>

          {/* Bottom Navigation: ONLY Previous Lesson & Next Lesson */}
          <footer className="mt-14 pt-8 border-t border-stone-200 flex items-center justify-between gap-4">
            {prevLesson ? (
              <button
                type="button"
                onClick={() => selectLesson(prevLesson.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 text-sm text-stone-800 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 text-stone-500 shrink-0" />
                <div className="text-right">
                  <div className="text-[11px] text-stone-500">درس قبلی</div>
                  <div className="font-medium">{prevLesson.title}</div>
                </div>
              </button>
            ) : (
              <div />
            )}

            {nextLesson ? (
              <button
                type="button"
                onClick={() => selectLesson(nextLesson.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-blue-200 bg-blue-50/70 hover:bg-blue-100/70 text-sm text-blue-900 transition-colors cursor-pointer"
              >
                <div className="text-left">
                  <div className="text-[11px] text-blue-700">درس بعدی</div>
                  <div className="font-semibold">{nextLesson.title}</div>
                </div>
                <ChevronLeft className="w-4 h-4 text-blue-700 shrink-0" />
              </button>
            ) : (
              <div />
            )}
          </footer>
        </article>
      </main>
    </div>
  );
}
