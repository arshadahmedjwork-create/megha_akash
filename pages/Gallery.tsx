import React from 'react';
import DomeGallery from '../components/DomeGallery';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Gallery: React.FC = () => {
    const navigate = useNavigate();

    const images = [
        { src: '/images/founder.jpg', alt: 'Founder' },
        { src: '/images/sister_rojamma.jpg', alt: 'Sister Rojamma' },
        { src: '/images/sister_showril.jpg', alt: 'Sister Showril' },
        { src: '/images/sister_showrilu.jpg', alt: 'Sister Showrilu' },
        { src: '/images/sister_stalwart_2.jpg', alt: 'Sister Stalwart' },
        { src: '/images/sisters_stalwarts.jpg', alt: 'Sisters Stalwarts' },
        { src: '/images/ss.jpg', alt: 'Sister' },
    ];

    return (
        <div className="relative w-screen h-screen bg-primary overflow-hidden">
            <div className="absolute top-6 left-6 z-50">
                <Button
                    onClick={() => navigate('/')}
                    variant="ghost"
                    className="text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/10 gap-2"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Home
                </Button>
            </div>
            <DomeGallery
                images={images}
                fit={0.75}
                minRadius={550}
                maxVerticalRotationDeg={10}
                segments={34}
                dragDampening={2}
                grayscale
                overlayBlurColor="hsl(var(--primary))"
            />
        </div>
    );
};

export default Gallery;
