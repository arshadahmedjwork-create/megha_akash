import React from 'react';

interface FormattedTextProps {
    text: string;
    className?: string;
    as?: React.ElementType; // allow rendering as p, span, h1, etc.
}

export function FormattedText({ text, className = "", as: Component = "span" }: FormattedTextProps) {
    if (!text) return null;

    // 1. Split by newlines first
    const lines = text.split('\\n');

    return (
        <Component className={className}>
            {lines.map((line, lineIndex) => {
                // 2. For each line, parse potential markdown: **bold**, _italic_
                // We can use a simple regex approach for this specific subset

                // This splits the string by the markers, keeping the markers in the array for context if needed, 
                // but easier: find matches and replace with elements.
                // A simple tokenizing approach is safer than nested regex replacements for simple cases.

                const tokens = line.split(/(\*\*.*?\*\*|_{1,2}.*?_{1,2})/g);

                const renderedLine = tokens.map((token, tokenIndex) => {
                    if (token.startsWith('**') && token.endsWith('**')) {
                        return <strong key={tokenIndex} className="font-bold">{token.slice(2, -2)}</strong>;
                    }
                    if ((token.startsWith('_') && token.endsWith('_')) || (token.startsWith('*') && token.endsWith('*') && !token.startsWith('**'))) {
                        // covers _italic_ and *italic* but not **bold** (which is handled above if split correctly, 
                        // but regex split order matters. The split regex above priorities ** over * if matched first? 
                        // actually standard split regex is simple.
                        // simpler approach:
                        return <em key={tokenIndex} className="italic">{token.slice(1, -1)}</em>;
                    }
                    return token;
                });

                return (
                    <React.Fragment key={lineIndex}>
                        {renderedLine}
                        {lineIndex < lines.length - 1 && <br />}
                    </React.Fragment>
                );
            })}
        </Component>
    );
}
