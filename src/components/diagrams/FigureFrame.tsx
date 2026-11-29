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
    <figure className="my-8 rounded-xl border border-stone-200 bg-white overflow-hidden">
      <div className="flex items-center justify-between gap-4 border-b border-stone-100 bg-stone-50/70 px-4 py-2.5">
        <span className="text-sm font-semibold text-stone-800">{title}</span>
        {isSchematic && (
          <span className="text-xs text-stone-500">نمودار شماتیک</span>
        )}
      </div>
      <div className="p-4 sm:p-5">{children}</div>
      {caption && (
        <figcaption className="border-t border-stone-100 bg-stone-50/40 px-4 py-2.5 text-xs leading-relaxed text-stone-600">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
