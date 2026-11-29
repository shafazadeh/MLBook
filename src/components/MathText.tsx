import React, { useMemo } from 'react';
import katex from 'katex';

interface MathProps {
  math: string;
  className?: string;
}

export const InlineMath: React.FC<MathProps> = ({ math, className = '' }) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode: false,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return math;
    }
  }, [math]);

  return (
    <span
      dir="ltr"
      className={`inline-block align-baseline mx-1.5 px-0.5 text-slate-950 ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export const MathBlock: React.FC<MathProps & { caption?: string }> = ({
  math,
  caption,
  className = '',
}) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode: true,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return math;
    }
  }, [math]);

  return (
    <figure className={`my-6 rounded-xl bg-white border border-slate-200 px-5 py-5 ${className}`}>
      <div
        dir="ltr"
        className="overflow-x-auto text-center text-slate-950"
        dangerouslySetInnerHTML={{ __html: html }}
      />
      {caption && (
        <figcaption className="mt-3 text-center text-[15px] text-slate-600">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
