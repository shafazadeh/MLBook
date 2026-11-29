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
      className={`inline-block align-baseline mx-0.5 ${className}`}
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
    <figure className={`my-6 rounded-xl bg-white border border-stone-200/90 px-4 py-4 ${className}`}>
      <div
        dir="ltr"
        className="overflow-x-auto text-center text-stone-900"
        dangerouslySetInnerHTML={{ __html: html }}
      />
      {caption && (
        <figcaption className="mt-2 text-center text-xs text-stone-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
