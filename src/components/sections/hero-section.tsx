'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function HeroSection() {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

  return (
    <section id="accueil" className="relative w-full h-[80vh] min-h-[500px] md:h-screen text-white overflow-hidden">
      <div className="relative h-full w-full">
        <Image
          src="https://firebasestorage.googleapis.com/v0/b/test-project-1-29958.appspot.com/o/6ed35a4f-561b-4299-97d8-19f6a27e7428?alt=media&token=d146c26b-1663-4428-a28a-534d7d10e524"
          alt="Portrait de Babou Paulin BAMOUNI"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className={isMounted ? 'opacity-100' : 'opacity-0'}>
            <blockquote className="font-headline text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight animate-fade-in-up" style={{animationDelay: '0.2s'}}>
              « Cette liberté de presse, sans laquelle aucun développement n’est possible... C’est bien une pareille liberté de presse qu’il nous faut en Afrique »
            </blockquote>
            <p className="mt-6 max-w-3xl mx-auto font-body text-lg md:text-xl text-white/90 animate-fade-in-up" style={{animationDelay: '0.6s'}}>
              - Babou Paulin BAMOUNI
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
