import React, { useMemo, useState } from 'react';
import { Eye, EyeOff, RotateCcw, Sparkles } from 'lucide-react';
import { FigureFrame } from './diagrams/FigureFrame';
import { MathBlock } from './MathText';

export interface CheatSheetCard {
  id: string;
  category: string;
  title: string;
  formula?: string;
  summary: string;
  examTip?: string;
}

interface CheatSheetCardDeckProps {
  title?: string;
  caption?: string;
  cards: CheatSheetCard[];
}

export const CheatSheetCardDeck: React.FC<CheatSheetCardDeckProps> = ({
  title = 'مرورگر تعاملی کارت‌های فرمول و نکات امتحانی',
  caption = 'برای محک زدن حافظه خود، «حالت خودآزمایی» را فعال کنید و پیش از نمایش پاسخ، فرمول یا نکته هر کارت را در ذهن مرور نمایید.',
  cards,
}) => {
  const categories = useMemo(
    () => ['همه', ...Array.from(new Set(cards.map((c) => c.category)))],
    [cards]
  );

  const [selectedCategory, setSelectedCategory] = useState<string>('همه');
  const [quizMode, setQuizMode] = useState<boolean>(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const visibleCards = useMemo(
    () =>
      selectedCategory === 'همه'
        ? cards
        : cards.filter((c) => c.category === selectedCategory),
    [cards, selectedCategory]
  );

  const toggleCard = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleQuizMode = () => {
    setQuizMode((prev) => {
      const next = !prev;
      if (next) {
        setRevealedIds({});
      }
      return next;
    });
  };

  const resetRevealed = () => {
    setRevealedIds({});
  };

  const toPersianDigits = (n: number) => n.toLocaleString('fa-IR');

  return (
    <FigureFrame title={title} caption={caption}>
      <div className="space-y-4">
        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div className="flex flex-wrap items-center gap-1.5">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            {quizMode && Object.values(revealedIds).some(Boolean) && (
              <button
                type="button"
                onClick={resetRevealed}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>مخفی کردن دوباره</span>
              </button>
            )}
            <button
              type="button"
              onClick={toggleQuizMode}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                quizMode
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-indigo-50 text-indigo-800 border-indigo-200 hover:bg-indigo-100'
              }`}
            >
              {quizMode ? (
                <>
                  <Eye className="w-3.5 h-3.5" />
                  <span>نمایش همه فرمول‌ها</span>
                </>
              ) : (
                <>
                  <EyeOff className="w-3.5 h-3.5" />
                  <span>حالت خودآزمایی</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {visibleCards.map((card, index) => {
            const isHidden = quizMode && !revealedIds[card.id];
            return (
              <div
                key={card.id}
                className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-200/80 px-2 py-0.5 rounded-md">
                      {card.category}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400 tabular-nums">
                      کارت {toPersianDigits(index + 1)} از {toPersianDigits(visibleCards.length)}
                    </span>
                  </div>
                  <div className="font-bold text-slate-900 text-[15px] leading-snug">
                    {card.title}
                  </div>

                  {isHidden ? (
                    <button
                      type="button"
                      onClick={() => toggleCard(card.id)}
                      className="w-full py-5 rounded-lg border border-dashed border-slate-300 bg-white hover:border-indigo-400 hover:bg-indigo-50/40 text-xs font-semibold text-slate-600 hover:text-indigo-700 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>کلیک کنید تا فرمول و توضیح این کارت نمایش داده شود</span>
                    </button>
                  ) : (
                    <div className="space-y-2">
                      {card.formula && (
                        <div className="rounded-lg bg-white border border-slate-200/80 px-2 py-1 overflow-x-auto">
                          <MathBlock math={card.formula} />
                        </div>
                      )}
                      <p className="text-[13.5px] text-slate-700 leading-7">
                        {card.summary}
                      </p>
                      {card.examTip && (
                        <div className="rounded-lg bg-amber-50/80 border border-amber-200/80 px-3 py-2 text-[12.5px] text-amber-950 leading-6">
                          <strong>نکته امتحانی: </strong>
                          {card.examTip}
                        </div>
                      )}
                      {quizMode && (
                        <button
                          type="button"
                          onClick={() => toggleCard(card.id)}
                          className="text-xs font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
                        >
                          مخفی کردن پاسخ
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </FigureFrame>
  );
};
