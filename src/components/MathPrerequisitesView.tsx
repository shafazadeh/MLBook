import React from 'react';
import { ArrowRight, Calculator, ChevronLeft, ChevronRight } from 'lucide-react';
import { MATH_TOPICS } from '../data/mathFoundations';

interface MathPrerequisitesViewProps {
  activeTopicId: string;
  onSelectTopic: (topicId: string) => void;
  returnLessonTitle?: string;
  onReturnToBook?: () => void;
}

export const MathPrerequisitesView: React.FC<MathPrerequisitesViewProps> = ({
  activeTopicId,
  onSelectTopic,
  returnLessonTitle,
  onReturnToBook,
}) => {
  const currentIndex = Math.max(
    0,
    MATH_TOPICS.findIndex((t) => t.id === activeTopicId)
  );
  const activeTopic = MATH_TOPICS[currentIndex] ?? MATH_TOPICS[0];
  const prevTopic = currentIndex > 0 ? MATH_TOPICS[currentIndex - 1] : null;
  const nextTopic =
    currentIndex < MATH_TOPICS.length - 1 ? MATH_TOPICS[currentIndex + 1] : null;

  const selectAndScroll = (id: string) => {
    onSelectTopic(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex-1 flex flex-col lg:flex-row">
      {/* Right Sidebar (Desktop) */}
      <aside className="hidden lg:block w-76 xl:w-80 shrink-0 border-l border-slate-200 bg-white">
        <div className="sticky top-[61px] h-[calc(100vh-61px)] overflow-y-auto p-5 space-y-5">
          {returnLessonTitle && onReturnToBook && (
            <button
              type="button"
              onClick={onReturnToBook}
              className="w-full flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-blue-200 bg-blue-50/70 hover:bg-blue-100 text-blue-800 text-sm font-semibold transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4 shrink-0" />
              <span className="truncate">بازگشت به: {returnLessonTitle}</span>
            </button>
          )}

          <div className="space-y-2">
            <div className="px-2 pb-0.5 text-[15px] font-extrabold text-indigo-700">
              سرفصل‌های ریاضیات پایه
            </div>
            <ul className="mr-3.5 pr-2.5 border-r-2 border-indigo-100 space-y-1">
              {MATH_TOPICS.map((topic) => {
                const isActive = topic.id === activeTopic.id;
                return (
                  <li key={topic.id}>
                    <button
                      type="button"
                      onClick={() => selectAndScroll(topic.id)}
                      className={`w-full text-right px-3 py-2 rounded-lg text-[13.5px] transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-indigo-600 text-white font-semibold'
                          : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                      }`}
                    >
                      <span className="leading-relaxed">{topic.title}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </aside>

      {/* Main Math Content */}
      <main className="flex-1 min-w-0">
        <article className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-10">
          {/* Mobile return & topic switcher */}
          <div className="lg:hidden space-y-4 mb-6">
            {returnLessonTitle && onReturnToBook && (
              <button
                type="button"
                onClick={onReturnToBook}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-blue-200 bg-blue-50 text-blue-800 text-sm font-semibold cursor-pointer"
              >
                <ArrowRight className="w-4 h-4 shrink-0" />
                <span>بازگشت به درس: {returnLessonTitle}</span>
              </button>
            )}
            <div className="flex flex-wrap gap-2">
              {MATH_TOPICS.map((topic) => {
                const isActive = topic.id === activeTopic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => selectAndScroll(topic.id)}
                    className={`px-3 py-2 rounded-lg text-sm border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-indigo-600 border-indigo-600 text-white font-semibold'
                        : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    {topic.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clean Header */}
          <header className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2 text-sm font-semibold text-indigo-700 mb-2">
              <Calculator className="w-4 h-4" />
              <span>یادآوری ریاضیات پایه</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
              {activeTopic.title}
            </h1>
            <p className="text-[15.5px] text-slate-600 mt-2 leading-7">
              {activeTopic.subtitle} — کاربرد در: <span className="font-medium text-slate-800">{activeTopic.usedIn}</span>
            </p>
          </header>

          {/* Content Card */}
          <div className="lesson-prose rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10 text-[15.5px]">
            {activeTopic.content()}
          </div>

          {/* Bottom Navigation */}
          <footer className="mt-10 pt-4 flex flex-wrap items-center justify-between gap-4">
            {prevTopic ? (
              <button
                type="button"
                onClick={() => selectAndScroll(prevTopic.id)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/40 text-base text-slate-800 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 text-indigo-600 shrink-0" />
                <div className="text-right">
                  <div className="text-xs text-slate-500">مبحث قبلی</div>
                  <div className="font-semibold text-[15px]">{prevTopic.title}</div>
                </div>
              </button>
            ) : (
              <div />
            )}

            {nextTopic ? (
              <button
                type="button"
                onClick={() => selectAndScroll(nextTopic.id)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-base transition-colors cursor-pointer"
              >
                <div className="text-left">
                  <div className="text-xs text-white/85">مبحث بعدی</div>
                  <div className="font-bold text-[15px]">{nextTopic.title}</div>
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
  );
};
