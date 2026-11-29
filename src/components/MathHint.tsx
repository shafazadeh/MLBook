import React, { useState, useRef, useEffect } from 'react';
import { HelpCircle, ArrowLeft, X, Calculator } from 'lucide-react';
import { useLessonNavigation } from '../context/LessonNavigationContext';

interface MathHintProps {
  /** Visible inline text (e.g. "ترانهاده (Transpose)") */
  children: React.ReactNode;
  /** Tooltip title */
  title: string;
  /** Short plain-language math explanation */
  explanation: React.ReactNode;
  /** Optional prerequisite topic ID in the dedicated Basic Math section */
  mathTopicId?: string;
  /** Label for the Basic Math topic link */
  mathTopicLabel?: string;
  /** Optional ML lesson ID to jump to */
  lessonId?: string;
  /** Label for the ML lesson link */
  lessonLabel?: string;
}

export const MathHint: React.FC<MathHintProps> = ({
  children,
  title,
  explanation,
  mathTopicId,
  mathTopicLabel,
  lessonId,
  lessonLabel,
}) => {
  const [open, setOpen] = useState(false);
  const [alignLeft, setAlignLeft] = useState(false);
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const { goToLesson, goToMathTopic } = useLessonNavigation();

  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  const checkPosition = () => {
    if (!wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    setAlignLeft(rect.left < 240);
  };

  const toggleOpen = () => {
    if (!open) checkPosition();
    setOpen((prev) => !prev);
  };

  return (
    <span
      ref={wrapperRef}
      className="relative inline-block"
      onMouseEnter={() => {
        checkPosition();
        setOpen(true);
      }}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={toggleOpen}
        aria-expanded={open}
        className="inline-flex items-center gap-1 border-b border-dashed border-blue-500 text-blue-800 hover:bg-blue-50 px-1 rounded-xs transition-colors cursor-help font-medium"
      >
        <span>{children}</span>
        <HelpCircle className="w-3.5 h-3.5 text-blue-600 shrink-0" />
      </button>

      {open && (
        <span
          role="tooltip"
          dir="rtl"
          className={`absolute top-full mt-2 z-40 w-76 sm:w-90 max-w-[88vw] rounded-xl border border-slate-200 bg-white p-4 shadow-xl text-right block ${
            alignLeft ? 'left-0' : 'right-0'
          }`}
        >
          <span className="flex items-start justify-between gap-2 mb-1.5">
            <span className="text-sm font-bold text-blue-800">{title}</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setOpen(false);
              }}
              className="text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
              aria-label="بستن راهنما"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </span>

          <span className="block text-[13.5px] leading-7 text-slate-700 font-normal">
            {explanation}
          </span>

          {mathTopicId && mathTopicLabel && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setOpen(false);
                goToMathTopic(mathTopicId);
              }}
              className="mt-3 w-full inline-flex items-center justify-between gap-2 text-xs font-bold text-indigo-800 hover:text-indigo-950 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 px-3 py-2 rounded-lg transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5">
                <Calculator className="w-3.5 h-3.5 shrink-0" />
                <span>یادآوری کامل در ریاضیات پایه: {mathTopicLabel}</span>
              </span>
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
            </button>
          )}

          {!mathTopicId && lessonId && lessonLabel && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setOpen(false);
                goToLesson(lessonId);
              }}
              className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-900 bg-blue-50 hover:bg-blue-100 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
            >
              <span>مرور درس: {lessonLabel}</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
          )}
        </span>
      )}
    </span>
  );
};
