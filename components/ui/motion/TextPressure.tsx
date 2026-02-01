import { useRef, useState, useEffect } from 'react';

interface TextPressureProps {
    text: string;
    fontFamily?: string;
    fontClass?: string;
    width?: boolean;
    weight?: boolean;
    italic?: boolean;
    alpha?: boolean;
    flex?: boolean;
    stroke?: boolean;
    scale?: boolean;
    textColor?: string;
    strokeColor?: string;
    className?: string;
    minFontSize?: number;
}

export const TextPressure = ({
    text,
    fontFamily,
    fontClass = "",
    width = true,
    weight = true,
    italic = true,
    alpha = false,
    flex = true,
    stroke = false,
    scale = false,
    textColor = "#000000",
    strokeColor = "#000000",
    className = "",
    minFontSize = 24,
}: TextPressureProps) => {
    const containerRef = useRef<HTMLHeadingElement | null>(null);
    const titleRef = useRef<HTMLSpanElement | null>(null);
    const spansRef = useRef<(HTMLSpanElement | null)[]>([]);

    const mouseRef = useRef({ x: 0, y: 0 });
    const cursorRef = useRef({ x: 0, y: 0 });

    const [fontSize, setFontSize] = useState(minFontSize);
    const [scaleY, setScaleY] = useState(1);
    const [lineHeight, setLineHeight] = useState(1);

    const chars = text.split("");

    const dist = (a: { x: number; y: number }, b: { x: number; y: number }) => {
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        return Math.sqrt(dx * dx + dy * dy);
    };

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            cursorRef.current.x = e.clientX;
            cursorRef.current.y = e.clientY;
        };
        const handleTouchMove = (e: TouchEvent) => {
            const touch = e.touches[0];
            cursorRef.current.x = touch.clientX;
            cursorRef.current.y = touch.clientY;
        };

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("touchmove", handleTouchMove);

        if (containerRef.current) {
            const { left, top, width, height } =
                containerRef.current.getBoundingClientRect();
            mouseRef.current.x = left + width / 2;
            mouseRef.current.y = top + height / 2;
        }

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("touchmove", handleTouchMove);
        };
    }, []);

    useEffect(() => {
        const setSize = () => {
            if (!containerRef.current || !titleRef.current) return;

            const { width: containerW, height: containerH } =
                containerRef.current.getBoundingClientRect();
            const newFontSize = containerW / (chars.length / 2); // Approximate logic

            setFontSize(Math.max(newFontSize, minFontSize));
            setLineHeight(newFontSize);
        };

        setSize();
        window.addEventListener("resize", setSize);
        return () => window.removeEventListener("resize", setSize);
    }, [chars.length, minFontSize]);

    useEffect(() => {
        let rafId: number;
        const animate = () => {
            mouseRef.current.x += (cursorRef.current.x - mouseRef.current.x) / 15;
            mouseRef.current.y += (cursorRef.current.y - mouseRef.current.y) / 15;

            if (titleRef.current) {
                const titleRect = titleRef.current.getBoundingClientRect();
                const maxDist = titleRect.width / 2;

                spansRef.current.forEach((span) => {
                    if (!span) return;
                    const rect = span.getBoundingClientRect();
                    const charCenter = {
                        x: rect.left + rect.width / 2,
                        y: rect.top + rect.height / 2,
                    };

                    const d = dist(mouseRef.current, charCenter);
                    const getAttr = (distance: number, minVal: number, maxVal: number) => {
                        const val = maxVal - Math.abs((maxVal * d) / maxDist);
                        return Math.max(minVal, val + minVal);
                    };

                    const wdth = width ? Math.floor(getAttr(d, 5, 200)) : 100;
                    const wght = weight ? Math.floor(getAttr(d, 100, 900)) : 400;
                    const ital = italic ? getAttr(d, 0, 1) : 0;
                    const alp = alpha ? getAttr(d, 0, 1) : 1;

                    span.style.opacity = alp.toString();
                    span.style.fontVariationSettings = `'wght' ${wght}, 'wdth' ${wdth}, 'ital' ${ital}`;
                });
            }

            rafId = requestAnimationFrame(animate);
        };

        animate();
        return () => cancelAnimationFrame(rafId);
    }, [width, weight, italic, alpha, chars.length]);

    return (
        <div
            ref={containerRef}
            className={`relative w-full h-full text-center ${className}`}
        >
            <style>
                {`@font-face {
            font-family: '${fontFamily}';
            src: url('/fonts/Inter-VariableFont_slnt,wght.ttf'); /* Ensure you have a variable font or fallback */
        }`}
            </style>
            <h1
                ref={titleRef as any}
                className={`flex justify-center items-center w-full h-full ${fontClass}`}
                style={{ fontSize, lineHeight: 1 }}
            >
                {chars.map((char, i) => (
                    <span
                        key={i}
                        ref={(el) => (spansRef.current[i] = el)}
                        className="inline-block"
                        style={{
                            color: textColor,
                            WebkitTextStroke: stroke ? `1px ${strokeColor}` : "none",
                            willChange: "transform, opacity, font-variation-settings",
                        }}
                    >
                        {char}
                    </span>
                ))}
            </h1>
        </div>
    );
};
