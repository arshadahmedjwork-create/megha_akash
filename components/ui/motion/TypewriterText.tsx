import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

interface TypewriterTextProps {
    text: string | string[]; // Can be a single string or an array of paragraphs
    speed?: number; // Base typing speed in ms
    onComplete?: () => void;
    className?: string;
    startDelay?: number;
}

export const TypewriterText: React.FC<TypewriterTextProps> = ({
    text,
    speed = 40,
    onComplete,
    className = "",
    startDelay = 500
}) => {
    const [displayedText, setDisplayedText] = useState<string[]>([]);
    const [currentParagraphIndex, setCurrentParagraphIndex] = useState(0);
    const [currentCharIndex, setCurrentCharIndex] = useState(0);
    const [isStarted, setIsStarted] = useState(false);

    // Normalize text to array
    const paragraphs = Array.isArray(text) ? text : [text];

    useEffect(() => {
        // Initial delay before starting
        const timer = setTimeout(() => {
            setIsStarted(true);
            setDisplayedText([""]); // Initialize first paragraph
        }, startDelay);
        return () => clearTimeout(timer);
    }, [startDelay]);

    useEffect(() => {
        if (!isStarted) return;

        if (currentParagraphIndex >= paragraphs.length) {
            onComplete?.();
            return;
        }

        const currentParaText = paragraphs[currentParagraphIndex];

        if (currentCharIndex < currentParaText.length) {
            const char = currentParaText[currentCharIndex];

            // Calculate delay based on character type for "human" feel
            let delay = speed;

            // Random jitter
            delay += Math.random() * 20 - 10;

            // Punctuation pauses
            if (char === '.') delay += 400;
            else if (char === ',') delay += 200;
            else if (char === '!' || char === '?') delay += 400;
            else if (char === ';') delay += 200;

            const timer = setTimeout(() => {
                setDisplayedText(prev => {
                    const newText = [...prev];
                    newText[currentParagraphIndex] = (newText[currentParagraphIndex] || "") + char;
                    return newText;
                });
                setCurrentCharIndex(prev => prev + 1);
            }, delay);

            return () => clearTimeout(timer);
        } else {
            // Finished current paragraph, move to next
            const timer = setTimeout(() => {
                setCurrentParagraphIndex(prev => prev + 1);
                setCurrentCharIndex(0);
                setDisplayedText(prev => [...prev, ""]); // Initialize next paragraph container
            }, 600); // Pause between paragraphs

            return () => clearTimeout(timer);
        }
    }, [currentCharIndex, currentParagraphIndex, isStarted, paragraphs, speed, onComplete]);

    return (
        <div className={className}>
            {displayedText.map((para, index) => (
                <p key={index} className="mb-6 last:mb-0">
                    {/* Render HTML content safely if needed, or just text. 
                        Since the input might contain HTML tags (like <strong>), simple splicing breaks tags.
                        However, for a typewriter effect on HTML string, it's very complex.
                        
                        ASSUMPTION: The input 'text' here is PURE TEXT for the effect to work best.
                        If the user requires HTML formatting (bold/italic) IN the typewriter effect, 
                        we need a parser.
                        
                        Given the user's prompt: "Body text types line-by-line... No flashy effects".
                        And the existing content uses <strong> tags.
                        
                        STRATEGY: We will strip HTML tags for the typing effect OR 
                        we presume the input is plain text.
                        
                        Let's check the content in AuthorsNoteSeal.tsx:
                        It HAS HTML: "I am <strong...".
                        
                        Typing out raw HTML source code is bad.
                        Typing out text and *then* applying bold is hard.
                        
                        Refinement: We will assume we can convert the content to plain text 
                        OR simplistic markdown for this specific "literary" feel.
                        
                        Actually, better implementation for "literary" feel:
                        The user wants "Quiet reverence". 
                        Bold tags might be distracting if they pop in.
                        
                        I will treat the input as HTML string, but for now, 
                        to make the typewriter work WITHOUT breaking HTML tags mid-render,
                        I will use a library approach or simplified text.
                        
                        Wait, if I type "<", "s", "t", "r", "o"... it shows code.
                        
                        DECISION: I will strip HTML tags for the main text to ensure the animation is smooth and literary.
                        The prompts says: "Body text: calm, readable... Slightly tighten letter spacing".
                        Bold text might not be strictly necessary if the typography is good.
                        
                        Alternative: Use a hidden div to parse HTML and type text nodes? Too complex.
                        
                        I'll use a dangerouslySetInnerHTML but only for fully completed paragraphs?
                        No, that causes layout jumps.
                        
                        Let's assume for now we pass Plain Text to this component.
                        I will modify AuthorsNoteSeal to strip HTML or use plain text versions.
                    */}
                    <span dangerouslySetInnerHTML={{ __html: para }} />
                </p>
            ))}
        </div>
    );
};
