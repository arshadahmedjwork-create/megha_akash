import React from 'react';
import { motionTokens } from '@/lib/motion-tokens';

interface ElectricBorderProps {
    children: React.ReactNode;
    color?: string;
    className?: string; // Outer wrapper class
    radiusClass?: string; // e.g. "rounded-lg" or "rounded-full"
    active?: boolean;
}

export function ElectricBorder({
    children,
    color = "var(--primary)",
    className = "",
    radiusClass = "rounded-lg",
    active
}: ElectricBorderProps) {
    return (
        <div className={`relative group ${className}`}>
            {/* The Border Effect */}
            <div
                className={`absolute -inset-0.5 ${radiusClass} bg-gradient-to-r from-transparent via-[${color}] to-transparent opacity-0 transition-opacity duration-300 ${active ? 'opacity-100' : 'group-hover:opacity-100'}`}
                style={{
                    background: `conic-gradient(from 90deg at 50% 50%, transparent 0%, ${color} 50%, transparent 100%)`,
                    animation: 'spin 4s linear infinite'
                }}
            />
            {/* Mask to show only border */}
            <div className={`absolute inset-[1px] bg-background ${radiusClass} z-0`} />

            <div className="relative z-10">
                {children}
            </div>

            <style>{`
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
}
