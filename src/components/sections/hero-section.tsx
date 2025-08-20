'use client';

import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { useEffect, useState } from 'react';
import Autoplay from "embla-carousel-autoplay";

const heroImages = [
  { src: 'https://placehold.co/1600x900.png', alt: 'Portrait de Babou Paulin BAMOUNI', hint: 'portrait man' },
  { src: 'https://placehold.co/1600x900.png', alt: 'Babou Paulin BAMOUNI lors d\'un discours', hint: 'activist speech' },
  { src: 'https://placehold.co/1600x900.png', alt: 'Babou Paulin BAMOUNI avec la communauté', hint: 'community leader' },
];

export default function HeroSection() {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

  return (
    <section id="accueil" className="relative w-full h-[80vh] min-h-[500px] md:h-screen text-white overflow-hidden">
      <Carousel 
        className="w-full h-full"
        plugins={[
            Autoplay({
              delay: 5000,
              stopOnInteraction: true,
            }),
          ]}
        opts={{
            loop: true,
        }}
        >
        <CarouselContent className="h-full">
          {heroImages.map((image, index) => (
            <CarouselItem key={index} className="h-full">
              <div className="relative h-full w-full">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover"
                  priority={index === 0}
                  data-ai-hint={image.hint}
                />
                <div className="absolute inset-0 bg-black/50" />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 text-white border-white/50 hover:bg-white/20 hover:text-white" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 text-white border-white/50 hover:bg-white/20 hover:text-white" />
      </Carousel>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className={isMounted ? 'opacity-100' : 'opacity-0'}>
            <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight animate-fade-in-up" style={{animationDelay: '0.2s'}}>
              Babou Paulin BAMOUNI
            </h1>
            <p className="mt-4 max-w-3xl mx-auto font-body text-lg md:text-xl lg:text-2xl text-white/90 animate-fade-in-up" style={{animationDelay: '0.6s'}}>
              Une Vie de Combat, Un Héritage d'Espoir
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
