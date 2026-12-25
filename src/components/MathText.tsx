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

function renderInlineMath(text: string, keyPrefix: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const mathRegex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;
  while ((match = mathRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      out.push(
        <React.Fragment key={`${keyPrefix}-t-${idx++}`}>
          {text.slice(lastIndex, match.index)}
        </React.Fragment>,
      );
    }
    if (match[1] !== undefined) {
      out.push(<Tex key={`${keyPrefix}-d-${idx++}`} expr={match[1]} display />);
    } else if (match[2] !== undefined) {
      out.push(<Tex key={`${keyPrefix}-m-${idx++}`} expr={match[2]} />);
    }
    lastIndex = mathRegex.lastIndex;
  }
  if (lastIndex < text.length) {
    out.push(
      <React.Fragment key={`${keyPrefix}-t-${idx++}`}>
        {text.slice(lastIndex)}
      </React.Fragment>,
    );
  }
  return out;
}

/**
 * Parses text containing inline ($...$), display ($$...$$) LaTeX segments,
 * and basic Markdown emphasis (**bold** and *italic*), rendering math with KaTeX
 * while keeping plain prose crisp and safe (no raw HTML injection for prose).
 */
export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const nodes = useMemo(() => {
    const out: React.ReactNode[] = [];
    // Protect math segments first so asterisks inside LaTeX (e.g. A^* or A'^*) stay intact
    const tokenRegex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$|\*\*([\s\S]+?)\*\*|\*([^*\n]+?)\*/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    let idx = 0;
    while ((match = tokenRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        out.push(
          <React.Fragment key={`p-${idx++}`}>
            {text.slice(lastIndex, match.index)}
          </React.Fragment>,
        );
      }
      if (match[1] !== undefined) {
        out.push(<Tex key={`d-${idx++}`} expr={match[1]} display />);
      } else if (match[2] !== undefined) {
        out.push(<Tex key={`m-${idx++}`} expr={match[2]} />);
      } else if (match[3] !== undefined) {
        out.push(
          <strong key={`b-${idx++}`} className="font-semibold text-[#0F172A]">
            {renderInlineMath(match[3], `b-${idx}`)}
          </strong>,
        );
      } else if (match[4] !== undefined) {
        out.push(
          <em key={`i-${idx++}`}>
            {renderInlineMath(match[4], `i-${idx}`)}
          </em>,
        );
      }
      lastIndex = tokenRegex.lastIndex;
    }
    if (lastIndex < text.length) {
      out.push(<React.Fragment key={`p-${idx++}`}>{text.slice(lastIndex)}</React.Fragment>);
    }
    return out;
  }, [text]);

  return <span className={className}>{nodes}</span>;
};
