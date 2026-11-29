import React from 'react';

interface FigureFrameProps {
  title: string;
  caption?: string;
  isSchematic?: boolean;
  children: React.ReactNode;
}

export const FigureFrame: React.FC<FigureFrameProps> = ({
  title,
  caption,
  isSchematic = false,
  children,
}) => {
  return (
    <figure className="my-8 rounded-2xl border border-slate-200 bg-white overflow-hidden">
      <div className="flex items-center justify-between gap-4 border-b border-slate-100 bg-slate-50/70 px-5 py-3">
        <span className="text-[15px] font-bold text-slate-800">{title}</span>
        {isSchematic && (
          <span className="text-xs text-blue-700 font-semibold">نمودار شماتیک</span>
        )}
      </div>
      <div className="p-4 sm:p-6">{children}</div>
      {caption && (
        <figcaption className="border-t border-slate-100 bg-slate-50/40 px-5 py-3 text-sm leading-relaxed text-slate-600">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
