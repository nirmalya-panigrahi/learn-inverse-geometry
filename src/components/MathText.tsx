import React, { useMemo } from 'react';
import katex from 'katex';

interface TexProps {
  expr: string;
  display?: boolean;
  className?: string;
}

export const Tex: React.FC<TexProps> = ({ expr, display = false, className = '' }) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(expr, {
        displayMode: display,
        throwOnError: false,
        strict: 'ignore',
        trust: false,
      });
    } catch {
      return expr;
    }
  }, [expr, display]);

  if (display) {
    return (
      <div
        className={`overflow-x-auto ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
};

interface MathTextProps {
  text: string;
  className?: string;
}

/**
 * Parses text containing inline ($...$) and display ($$...$$) LaTeX segments
 * and renders math using KaTeX while keeping plain prose crisp and accessible.
 */
export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const segments = useMemo(() => {
    const out: Array<{ kind: 'text' | 'inline' | 'display'; value: string }> = [];
    const regex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        out.push({ kind: 'text', value: text.slice(lastIndex, match.index) });
      }
      if (match[1] !== undefined) {
        out.push({ kind: 'display', value: match[1] });
      } else if (match[2] !== undefined) {
        out.push({ kind: 'inline', value: match[2] });
      }
      lastIndex = regex.lastIndex;
    }
    if (lastIndex < text.length) {
      out.push({ kind: 'text', value: text.slice(lastIndex) });
    }
    return out;
  }, [text]);

  return (
    <span className={className}>
      {segments.map((seg, i) => {
        if (seg.kind === 'display') {
          return <Tex key={i} expr={seg.value} display />;
        }
        if (seg.kind === 'inline') {
          return <Tex key={i} expr={seg.value} />;
        }
        return <React.Fragment key={i}>{seg.value}</React.Fragment>;
      })}
    </span>
  );
};
