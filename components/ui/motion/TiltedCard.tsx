import Tilt from 'react-parallax-tilt';
import React from "react";

interface TiltedCardProps {
    children: React.ReactNode;
    className?: string;
    maxTilt?: number; // Maximum tilt angle in degrees
}

export function TiltedCard({ children, className = "", maxTilt = 25 }: TiltedCardProps) {
    return (
        <Tilt
            tiltMaxAngleX={maxTilt}
            tiltMaxAngleY={maxTilt}
            scale={1.05}
            transitionSpeed={1000}
            perspective={1000}
            className={className}
        >
            {children}
        </Tilt>
    );
}
