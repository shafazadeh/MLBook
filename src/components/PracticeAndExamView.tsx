import React, { useState, useMemo, useEffect } from 'react';
import {
  Eye,
  EyeOff,
  RotateCcw,
  CheckCircle2,
  XCircle,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';
import { QUESTION_BANK, QuestionItem } from '../data/questionBank';
import { LESSON_GROUPS } from '../chapters';

type Mode = 'practice' | 'exam';
export type CategoryFilter = 'all' | QuestionItem['groupId'];

interface PracticeAndExamViewProps {
  initialCategory?: CategoryFilter;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const GROUP_ACCENT: Record<CategoryFilter, { activeBtn: string; labelText: string }> = {
  all: {
    activeBtn: 'bg-blue-600 border-blue-600 text-white',
    labelText: 'text-blue-700',
  },
  foundations: {
    activeBtn: 'bg-blue-600 border-blue-600 text-white',
    labelText: 'text-blue-700',
  },
  'linear-gd': {
    activeBtn: 'bg-sky-600 border-sky-600 text-white',
    labelText: 'text-sky-700',
  },
  'multivariate-normal': {
    activeBtn: 'bg-teal-600 border-teal-600 text-white',
    labelText: 'text-teal-700',
  },
  'probabilistic-ml': {
    activeBtn: 'bg-violet-600 border-violet-600 text-white',
    labelText: 'text-violet-700',
  },
  'perceptron-theory': {
    activeBtn: 'bg-cyan-600 border-cyan-600 text-white',
    labelText: 'text-cyan-700',
  },
  'bayesian-density': {
    activeBtn: 'bg-amber-600 border-amber-600 text-white',
    labelText: 'text-amber-700',
  },
  'regression-deep-dive': {
    activeBtn: 'bg-rose-600 border-rose-600 text-white',
    labelText: 'text-rose-700',
  },
  'basis-regularization-bias-variance': {
    activeBtn: 'bg-emerald-600 border-emerald-600 text-white',
    labelText: 'text-emerald-700',
  },
  'probabilistic-regression-bayesian': {
    activeBtn: 'bg-indigo-600 border-indigo-600 text-white',
    labelText: 'text-indigo-700',
  },
  'linear-classifiers-perceptron-lda': {
    activeBtn: 'bg-fuchsia-600 border-fuchsia-600 text-white',
    labelText: 'text-fuchsia-700',
  },
  'svm-and-kernel-methods': {
    activeBtn: 'bg-orange-600 border-orange-600 text-white',
    labelText: 'text-orange-700',
  },
  'decision-trees': {
    activeBtn: 'bg-green-600 border-green-600 text-white',
    labelText: 'text-green-700',
  },
  'instance-based': {
    activeBtn: 'bg-purple-600 border-purple-600 text-white',
    labelText: 'text-purple-700',
  },
  'feature-selection': {
    activeBtn: 'bg-pink-600 border-pink-600 text-white',
    labelText: 'text-pink-700',
  },
};

export const PracticeAndExamView: React.FC<PracticeAndExamViewProps> = ({
  initialCategory = 'all',
}) => {
  const [mode, setMode] = useState<Mode>('practice');
  const [category, setCategory] = useState<CategoryFilter>(initialCategory);
  const [practiceIndex, setPracticeIndex] = useState<number>(0);

  useEffect(() => {
    setCategory(initialCategory);
    setMode('practice');
    setPracticeIndex(0);
    setRevealedIds({});
  }, [initialCategory]);

  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [examSeed, setExamSeed] = useState<number>(1);
  const [examCategory, setExamCategory] = useState<CategoryFilter>('all');
  const [examIndex, setExamIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [examSubmitted, setExamSubmitted] = useState<boolean>(false);
  const [examExpandedIds, setExamExpandedIds] = useState<Record<string, boolean>>({});

  const toPersianDigits = (n: number) => n.toLocaleString('fa-IR');

  const practiceQuestions = useMemo(() => {
    if (category === 'all') return QUESTION_BANK;
    return QUESTION_BANK.filter((q) => q.groupId === category);
  }, [category]);

  const examQuestions = useMemo(() => {
    const base =
      examCategory === 'all'
        ? QUESTION_BANK
        : QUESTION_BANK.filter((q) => q.groupId === examCategory);
    return shuffleArray(base);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [examCategory, examSeed]);

  const safePracticeIndex = Math.min(
    practiceIndex,
    Math.max(0, practiceQuestions.length - 1)
  );
  const currentPracticeQ = practiceQuestions[safePracticeIndex];

  const safeExamIndex = Math.min(
    examIndex,
    Math.max(0, examQuestions.length - 1)
  );
  const currentExamQ = examQuestions[safeExamIndex];

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleExamSolution = (id: string) => {
    setExamExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSelectOption = (qId: string, optionIdx: number) => {
    if (examSubmitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
  };

  const resetExam = (nextCategory?: CategoryFilter) => {
    if (nextCategory) setExamCategory(nextCategory);
    setExamIndex(0);
    setSelectedAnswers({});
    setExamSubmitted(false);
    setExamExpandedIds({});
    setExamSeed((s) => s + 1);
  };

  const answeredCount = examQuestions.filter(
    (q) => selectedAnswers[q.id] !== undefined
  ).length;
  const correctCount = examQuestions.filter(
    (q) => selectedAnswers[q.id] === q.correctIndex
  ).length;
  const scoreOutOf20 =
    examQuestions.length > 0
      ? (correctCount / examQuestions.length) * 20
      : 0;
  const percentScore =
    examQuestions.length > 0
      ? Math.round((correctCount / examQuestions.length) * 100)
      : 0;

  const categories: { id: CategoryFilter; label: string }[] = [
    { id: 'all', label: 'همه بخش‌ها (ترکیبی)' },
    ...LESSON_GROUPS.map((g) => ({
      id: g.id as CategoryFilter,
      label: g.title,
    })),
  ];

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10 py-8 sm:py-11">
      {/* Clean Header */}
      <header className="mb-8 pb-6 border-b border-slate-200">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
          نمونه سؤال و آزمون
        </h1>
        <p className="text-[16px] text-slate-600 mt-2.5 leading-8 max-w-3xl">
          حالت مطالعه خود را انتخاب کنید: می‌توانید بخش به بخش نمونه سؤال‌های تشریحی را یکی‌یکی حل کنید و پس از فکر کردن پاسخ را باز کنید، یا در حالت آزمون ۴ گزینه‌ای نمره خود را بسنجید.
        </p>

        {/* Mode Switcher */}
        <div className="mt-5 inline-flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200">
          <button
            type="button"
            onClick={() => setMode('practice')}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
              mode === 'practice'
                ? 'bg-white text-blue-700 shadow-2xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            نمونه سؤال تشریحی
          </button>
          <button
            type="button"
            onClick={() => setMode('exam')}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
              mode === 'exam'
                ? 'bg-blue-600 text-white shadow-2xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            حالت آزمون (۴ گزینه‌ای)
          </button>
        </div>
      </header>

      {/* ==================== PRACTICE MODE (SINGLE QUESTION) ==================== */}
      {mode === 'practice' && currentPracticeQ && (
        <div className="space-y-6">
          {/* Category Filter */}
          <div className="space-y-3">
            <div className="text-sm font-semibold text-slate-600">
              انتخاب بخش آموزشی برای حل نمونه سؤال:
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const isSelected = category === cat.id;
                const accent = GROUP_ACCENT[cat.id];
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setCategory(cat.id);
                      setPracticeIndex(0);
                      setRevealedIds({});
                    }}
                    className={`px-3.5 py-2 text-sm font-medium rounded-lg border transition-colors cursor-pointer ${
                      isSelected
                        ? accent.activeBtn
                        : 'bg-white border-slate-200 text-slate-700 hover:border-blue-300 hover:text-blue-700'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Question Stepper Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {practiceQuestions.map((q, idx) => {
                const isActive = idx === safePracticeIndex;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setPracticeIndex(idx)}
                    className={`min-w-9 h-9 px-2.5 rounded-lg text-sm font-bold border transition-colors cursor-pointer tabular-nums ${
                      isActive
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-blue-300 hover:text-blue-700'
                    }`}
                  >
                    {toPersianDigits(idx + 1)}
                  </button>
                );
              })}
            </div>
            <div className="text-sm font-medium text-slate-500 tabular-nums">
              سؤال {toPersianDigits(safePracticeIndex + 1)} از{' '}
              {toPersianDigits(practiceQuestions.length)}
            </div>
          </div>

          {/* Single Question Card — Question First, Category Bottom-Left */}
          {(() => {
            const q = currentPracticeQ;
            const isOpen = !!revealedIds[q.id];
            const groupTitle = LESSON_GROUPS.find((g) => g.id === q.groupId)?.title;
            const accent = GROUP_ACCENT[q.groupId];

            return (
              <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
                {/* 1. Question Statement First (Top Priority) */}
                <div className="text-[18px] sm:text-[19px] text-slate-900 leading-9 font-semibold">
                  {q.question}
                </div>

                {/* 2. Action Button on Right + Category on Bottom-Left */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => toggleReveal(q.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg border transition-colors cursor-pointer ${
                      isOpen
                        ? 'bg-slate-100 border-slate-300 text-slate-800 hover:bg-slate-200'
                        : 'bg-blue-600 border-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    {isOpen ? (
                      <>
                        <EyeOff className="w-4 h-4" />
                        <span>مخفی کردن پاسخ تشریحی</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-4 h-4" />
                        <span>نمایش پاسخ تشریحی و محاسبات</span>
                      </>
                    )}
                  </button>

                  <div
                    className={`text-sm font-medium ${accent.labelText} mr-auto text-left`}
                  >
                    {groupTitle} · {q.topicLabel}
                  </div>
                </div>

                {/* 3. Expandable Descriptive Answer */}
                {isOpen && (
                  <div className="pt-6 border-t border-slate-200 space-y-4 text-[16px]">
                    <div className="text-[15.5px] font-bold text-emerald-700">
                      پاسخ صحیح: {q.options[q.correctIndex]}
                    </div>
                    {q.solution}
                  </div>
                )}
              </section>
            );
          })()}

          {/* Single-Question Prev/Next Controls */}
          <div className="flex items-center justify-between gap-4 pt-2">
            <button
              type="button"
              disabled={safePracticeIndex === 0}
              onClick={() => setPracticeIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
              <span>سؤال قبلی</span>
            </button>

            <button
              type="button"
              disabled={safePracticeIndex >= practiceQuestions.length - 1}
              onClick={() =>
                setPracticeIndex((i) =>
                  Math.min(practiceQuestions.length - 1, i + 1)
                )
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-sm font-semibold text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <span>سؤال بعدی</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ==================== EXAM MODE (SINGLE QUESTION) ==================== */}
      {mode === 'exam' && currentExamQ && (
        <div className="space-y-6">
          {/* Exam Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200">
            <div className="space-y-2.5">
              <div className="text-sm font-semibold text-slate-600">
                محدوده سؤالات آزمون:
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => {
                  const isSelected = examCategory === cat.id;
                  const accent = GROUP_ACCENT[cat.id];
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => resetExam(cat.id)}
                      className={`px-3.5 py-2 text-sm font-medium rounded-lg border transition-colors cursor-pointer ${
                        isSelected
                          ? accent.activeBtn
                          : 'bg-white border-slate-200 text-slate-700 hover:border-blue-300 hover:text-blue-700'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => resetExam()}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-blue-600" />
              <span>آزمون جدید (بُر زدن سؤالات)</span>
            </button>
          </div>

          {/* Final Exam Score Card (after submission) */}
          {examSubmitted && (
            <div className="rounded-2xl border border-emerald-300 bg-white p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-bold text-emerald-700">نتیجه نهایی آزمون</div>
                  <div className="text-2xl font-bold text-slate-900 tabular-nums mt-1">
                    نمره: {scoreOutOf20.toFixed(1)} از ۲۰ ({toPersianDigits(percentScore)}٪)
                  </div>
                </div>
                <div className="text-base text-slate-700 tabular-nums space-y-1 text-left">
                  <div>
                    پاسخ صحیح:{' '}
                    <span className="font-bold text-emerald-700">
                      {toPersianDigits(correctCount)} از {toPersianDigits(examQuestions.length)}
                    </span>
                  </div>
                  <div>
                    پاسخ نادرست / بی‌پاسخ:{' '}
                    <span className="font-bold text-rose-700">
                      {toPersianDigits(examQuestions.length - correctCount)}
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-sm text-slate-600 pt-2 border-t border-slate-100">
                روی شماره هر سؤال کلیک کنید تا وضعیت پاسخ و راه‌حل تشریحی آن را ببینید.
              </p>
            </div>
          )}

          {/* Exam Question Stepper */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {examQuestions.map((q, idx) => {
                const isActive = idx === safeExamIndex;
                const isAnswered = selectedAnswers[q.id] !== undefined;
                const isCorrect = selectedAnswers[q.id] === q.correctIndex;

                let pillStyle =
                  'bg-white border-slate-200 text-slate-700 hover:border-blue-300';
                if (!examSubmitted) {
                  if (isActive) {
                    pillStyle = 'bg-blue-600 border-blue-600 text-white';
                  } else if (isAnswered) {
                    pillStyle = 'bg-blue-50 border-blue-300 text-blue-800';
                  }
                } else {
                  if (isCorrect) {
                    pillStyle = isActive
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'bg-emerald-50 border-emerald-300 text-emerald-800';
                  } else {
                    pillStyle = isActive
                      ? 'bg-rose-600 border-rose-600 text-white'
                      : 'bg-rose-50 border-rose-300 text-rose-800';
                  }
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setExamIndex(idx)}
                    className={`min-w-9 h-9 px-2.5 rounded-lg text-sm font-bold border transition-colors cursor-pointer tabular-nums ${pillStyle}`}
                  >
                    {toPersianDigits(idx + 1)}
                  </button>
                );
              })}
            </div>

            <div className="text-sm font-medium text-slate-500 tabular-nums">
              سؤال {toPersianDigits(safeExamIndex + 1)} از{' '}
              {toPersianDigits(examQuestions.length)} · پاسخ‌داده‌شده:{' '}
              {toPersianDigits(answeredCount)}
            </div>
          </div>

          {/* Single Exam Question Card — Question First, Category Bottom-Left */}
          {(() => {
            const q = currentExamQ;
            const userChoice = selectedAnswers[q.id];
            const isCorrect = userChoice === q.correctIndex;
            const isSolutionOpen = !!examExpandedIds[q.id];
            const groupTitle = LESSON_GROUPS.find((g) => g.id === q.groupId)?.title;
            const accent = GROUP_ACCENT[q.groupId];

            return (
              <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
                {/* 1. Question Statement First */}
                <div className="text-[18px] sm:text-[19px] text-slate-900 leading-9 font-semibold">
                  {q.question}
                </div>

                {/* 2. 4 Options */}
                <div className="grid grid-cols-1 gap-3">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = userChoice === optIdx;
                    const isRightOpt = q.correctIndex === optIdx;

                    let btnStyle =
                      'border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50/40';
                    if (!examSubmitted && isSelected) {
                      btnStyle =
                        'border-blue-600 bg-blue-50 text-blue-950 font-semibold';
                    } else if (examSubmitted) {
                      if (isRightOpt) {
                        btnStyle =
                          'border-emerald-500 bg-emerald-50/70 text-emerald-950 font-semibold';
                      } else if (isSelected && !isRightOpt) {
                        btnStyle =
                          'border-rose-400 bg-rose-50/70 text-rose-950';
                      } else {
                        btnStyle = 'border-slate-200 bg-slate-50/40 text-slate-500';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={examSubmitted}
                        onClick={() => handleSelectOption(q.id, optIdx)}
                        className={`w-full text-right px-4 py-3.5 rounded-xl border text-[16px] transition-colors flex items-start gap-3 ${
                          examSubmitted ? 'cursor-default' : 'cursor-pointer'
                        } ${btnStyle}`}
                      >
                        <span className="text-sm font-bold text-blue-600 tabular-nums mt-1 shrink-0">
                          {toPersianDigits(optIdx + 1)})
                        </span>
                        <span className="flex-1 leading-relaxed">{opt}</span>
                        {examSubmitted && isRightOpt && (
                          <span className="text-sm text-emerald-700 font-bold shrink-0">
                            صحیح
                          </span>
                        )}
                        {examSubmitted && isSelected && !isRightOpt && (
                          <span className="text-sm text-rose-700 font-bold shrink-0">
                            انتخاب شما
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* 3. Bottom Metadata & Solution Toggle (Category Bottom-Left) */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <div className="flex flex-wrap items-center gap-3">
                    {examSubmitted && (
                      <>
                        <span
                          className={`inline-flex items-center gap-1.5 text-sm font-bold ${
                            isCorrect ? 'text-emerald-700' : 'text-rose-700'
                          }`}
                        >
                          {isCorrect ? (
                            <>
                              <CheckCircle2 className="w-4 h-4" />
                              <span>پاسخ صحیح</span>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-4 h-4" />
                              <span>
                                {userChoice === undefined ? 'بی‌پاسخ' : 'پاسخ نادرست'}
                              </span>
                            </>
                          )}
                        </span>

                        <button
                          type="button"
                          onClick={() => toggleExamSolution(q.id)}
                          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg border border-blue-200 bg-white hover:bg-blue-50 text-blue-700 transition-colors cursor-pointer"
                        >
                          {isSolutionOpen ? (
                            <>
                              <EyeOff className="w-4 h-4" />
                              <span>بستن پاسخ تشریحی</span>
                            </>
                          ) : (
                            <>
                              <Eye className="w-4 h-4" />
                              <span>نمایش پاسخ تشریحی و نمودار</span>
                            </>
                          )}
                        </button>
                      </>
                    )}
                  </div>

                  <div
                    className={`text-sm font-medium ${accent.labelText} mr-auto text-left`}
                  >
                    {groupTitle} · {q.topicLabel}
                  </div>
                </div>

                {/* 4. Expandable Solution (after submit) */}
                {examSubmitted && isSolutionOpen && (
                  <div className="pt-6 border-t border-slate-200 text-[16px]">
                    {q.solution}
                  </div>
                )}
              </section>
            );
          })()}

          {/* Bottom Exam Navigation & Submit */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                disabled={safeExamIndex === 0}
                onClick={() => setExamIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
                <span>سؤال قبلی</span>
              </button>

              <button
                type="button"
                disabled={safeExamIndex >= examQuestions.length - 1}
                onClick={() =>
                  setExamIndex((i) => Math.min(examQuestions.length - 1, i + 1))
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <span>سؤال بعدی</span>
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>

            {!examSubmitted && (
              <button
                type="button"
                onClick={() => {
                  setExamSubmitted(true);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm sm:text-base font-bold transition-colors cursor-pointer"
              >
                پایان آزمون و محاسبه نمره
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
