import React, { useRef, useState, useEffect } from "react";
import {
    motion,
    useScroll,
    useSpring,
    useTransform,
    useMotionValue,
    useVelocity,
    useAnimationFrame
} from "framer-motion";
import { contentService } from "@/services/contentService";

// Utility to wrap value between min and max
const wrap = (min: number, max: number, v: number) => {
    const rangeSize = max - min;
    return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

// Assets
import campus from "@/assets/campus.jpg";
import schoolBuilding from "@/assets/school-building.jpg";
import stFront from "@/assets/st_front.jpeg";

interface ParallaxProps {
    children: React.ReactNode;
    baseVelocity: number;
}

function ParallaxText({ children, baseVelocity = 100 }: ParallaxProps) {
    const baseX = useMotionValue(0);
    const { scrollY } = useScroll();
    const scrollVelocity = useVelocity(scrollY);
    const smoothVelocity = useSpring(scrollVelocity, {
        damping: 50,
        stiffness: 400
    });
    const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
        clamp: false
    });

    /**
     * This is a magic wrapping for the length of the text - you
     * have to replace for wrapping that works for you or dynamically
     * calculate
     */
    const x = useTransform(baseX, (v) => `${wrap(-20, -45, v)}%`);

    const directionFactor = useRef<number>(1);
    useAnimationFrame((t, delta) => {
        let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

        /**
         * This is what changes the direction of the scroll once we
         * switch scrolling directions.
         */
        if (velocityFactor.get() < 0) {
            directionFactor.current = -1;
        } else if (velocityFactor.get() > 0) {
            directionFactor.current = 1;
        }

        moveBy += directionFactor.current * moveBy * velocityFactor.get();

        baseX.set(baseX.get() + moveBy);
    });

    /**
     * The number of times to repeat the child text should be dynamically calculated
     * based on the size of the text and viewport. Likewise, the x motion value is
     * currently wrapped between -20 and -45% - this 25% is derived from the fact
     * that we have four children (100% / 4). This would also want deriving from the
     * dynamically generated number of children.
     */
    return (
        <div className="overflow-hidden whitespace-nowrap flex flex-nowrap m-0 overflow-x-hidden">
            <motion.div className="flex flex-nowrap gap-8" style={{ x }}>
                {children}
                {children}
                {children}
                {children}
            </motion.div>
        </div>
    );
}

const defaultImages = [
    { src: schoolBuilding, alt: "School Building" },
    { src: campus, alt: "Campus Grounds" },
    { src: stFront, alt: "St. Joseph's Front" },
    { src: schoolBuilding, alt: "School Building" },
];

export function CarouselSection() {
    const [images, setImages] = useState(defaultImages);

    useEffect(() => {
        contentService.getSiteContent(['carousel_images'])
            .then(data => {
                const item = data.find(d => d.key === 'carousel_images');
                if (item && item.value) {
                    try {
                        const urls = JSON.parse(item.value);
                        if (Array.isArray(urls) && urls.length > 0) {
                            setImages(urls.map(url => ({ src: url, alt: "Campus Image" })));
                        }
                    } catch (e) {
                        console.error("Failed to parse carousel images", e);
                    }
                }
            })
            .catch(console.error);
    }, []);

    return (
        <section className="py-12 bg-background overflow-hidden relative z-10">
            {/* Subtle top/bottom borders */}
            <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/20 to-transparent absolute top-0" />
            <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/20 to-transparent absolute bottom-0" />

            <ParallaxText baseVelocity={-2}>
                {images.map((img, idx) => (
                    <div key={idx} className="relative aspect-video h-64 md:h-80 lg:h-96 rounded-lg overflow-hidden shrink-0 mx-2 shadow-sm grayscale hover:grayscale-0 transition-all duration-500">
                        <img
                            src={img.src}
                            alt={img.alt}
                            className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
                    </div>
                ))}
            </ParallaxText>
        </section>
    );
}
