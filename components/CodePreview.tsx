'use client';

import { Highlight, themes } from 'prism-react-renderer';

interface CodePreviewProps {
    code: string;
    language: string;
    filename?: string;
    maxLines?: number;
}

export default function CodePreview({ code, language, maxLines = 50 }: CodePreviewProps) {
    // Limit displayed lines for performance
    const lines = code.split('\n');
    const isTruncated = lines.length > maxLines;
    const displayCode = isTruncated
        ? lines.slice(0, maxLines).join('\n') + `\n\n... (${lines.length - maxLines} more lines)`
        : code;

    return (
        <div className="relative text-sm overflow-hidden">
            {/* Info bar */}
            <div className="flex items-center justify-between px-4 py-2 bg-gray-900/50 border-b border-gray-700/50">
                <span className="text-xs text-gray-500">
                    {lines.length} line{lines.length !== 1 ? 's' : ''}
                    {isTruncated && ` (showing first ${maxLines})`}
                </span>
                <button
                    onClick={() => navigator.clipboard.writeText(code)}
                    className="text-xs text-gray-500 hover:text-white transition-colors flex items-center gap-1"
                >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                            d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                        />
                    </svg>
                    Copy
                </button>
            </div>

            {/* Code content */}
            <div className="max-h-80 overflow-auto">
                <Highlight
                    theme={themes.nightOwl}
                    code={displayCode}
                    language={language}
                >
                    {({ className, style, tokens, getLineProps, getTokenProps }) => (
                        <pre
                            className={className}
                            style={{
                                ...style,
                                margin: 0,
                                padding: '1rem',
                                background: 'transparent',
                                fontSize: '0.8rem',
                                lineHeight: '1.5',
                            }}
                        >
                            {tokens.map((line, i) => (
                                <div key={i} {...getLineProps({ line })} className="table-row">
                                    <span className="table-cell pr-4 text-gray-600 select-none text-right" style={{ width: '3rem' }}>
                                        {i + 1}
                                    </span>
                                    <span className="table-cell">
                                        {line.map((token, key) => (
                                            <span key={key} {...getTokenProps({ token })} />
                                        ))}
                                    </span>
                                </div>
                            ))}
                        </pre>
                    )}
                </Highlight>
            </div>
        </div>
    );
}
