'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Camera, BookOpen, Award } from 'lucide-react';

const galleryItems = [
  { id: 1, type: 'Idéologies', src: 'https://placehold.co/600x400.png', title: 'Justice sociale', hint: 'protest crowd' },
  { id: 2, type: 'Idéologies', src: 'https://placehold.co/600x400.png', title: 'La Révolution', hint: 'revolution flag' },
  { id: 3, type: 'Idéologies', src: 'https://placehold.co/600x400.png', title: 'Développement du Burkina-Faso', hint: 'burkina faso map' },
  { id: 4, type: 'Idéologies', src: 'https://placehold.co/600x400.png', title: 'Liberté d’expression', hint: 'person speaking' },
  { id: 5, type: 'Événements', src: 'https://placehold.co/600x400.png', title: 'Décoration posthume', hint: 'medal of honor' },
  { id: 6, type: 'Événements', src: 'https://placehold.co/600x400.png', title: 'Inauguration du Mausolée', hint: 'memorial monument' },
  { id: 7, type: 'Événements', src: 'https://placehold.co/600x400.png', title: 'Baptême de l\'avenue', hint: 'street ceremony' },
  { id: 8, type: 'Photos', src: 'https://placehold.co/600x400.png', title: 'Portrait de Babou Paulin', hint: 'man portrait' },
];

const filters = ['Tout', 'Idéologies', 'Événements', 'Photos'];

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState('Tout');
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
      const observer = new IntersectionObserver(
          ([entry]) => {
              if (entry.isIntersecting) {
                  setIsVisible(true);
                  observer.unobserve(entry.target);
              }
          },
          {
              threshold: 0.1,
          }
      );

      if (sectionRef.current) {
          observer.observe(sectionRef.current);
      }

      return () => {
          if (sectionRef.current) {
              observer.unobserve(sectionRef.current);
          }
      };
  }, []);

  const filteredItems = galleryItems.filter(
    (item) => activeFilter === 'Tout' || item.type === activeFilter
  );
  
  const getIconForType = (type: string) => {
    switch (type) {
      case 'Photos': return <Camera className="h-4 w-4 mr-2" />;
      case 'Idéologies': return <BookOpen className="h-4 w-4 mr-2" />;
      case 'Événements': return <Award className="h-4 w-4 mr-2" />;
      default: return null;
    }
  }

  return (
    <section id="galerie" ref={sectionRef} className={cn("py-20 sm:py-32 transition-opacity duration-1000 ease-in", isVisible ? "opacity-100" : "opacity-0")}>
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={cn("text-center mb-16 transition-all duration-1000 ease-in-out", isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0")}>
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">Galerie Multimédia</h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            À travers ces articles, nous vous faisons découvrir ou redécouvrir ses idéologies concernant : la justice sociale, la Révolution, le développement du Burkina-Faso et de l’Afrique, la liberté d’expression.
          </p>
        </div>

        <div className={cn("flex justify-center mb-12 transition-all duration-1000 ease-in-out delay-200", isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0")}>
          <div className="flex flex-wrap justify-center gap-2 rounded-lg bg-card p-2">
            {filters.map((filter) => (
              <Button
                key={filter}
                variant={activeFilter === filter ? 'default' : 'ghost'}
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  'transition-all',
                  activeFilter === filter && 'bg-primary text-primary-foreground hover:bg-primary/90'
                )}
              >
                {getIconForType(filter)} {filter}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <div key={item.id} className={cn("transition-all duration-500 ease-in-out", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10" )} style={{ transitionDelay: `${index * 100}ms`}}>
                <Card className="overflow-hidden group relative shadow-md hover:shadow-xl transition-all duration-300 h-full">
                <CardContent className="p-0">
                    <div className="aspect-w-4 aspect-h-3">
                    <Image
                        src={item.src}
                        alt={item.title}
                        width={600}
                        height={400}
                        className="object-cover w-full h-full transform transition-transform duration-500 group-hover:scale-110"
                        data-ai-hint={item.hint}
                    />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent transition-opacity duration-300"></div>
                    <div className="absolute bottom-0 left-0 p-4 w-full">
                    <div className="flex items-center text-xs font-semibold text-accent mb-1 opacity-0 transform translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                        {getIconForType(item.type)} {item.type}
                    </div>
                    <h3 className="font-headline text-lg font-semibold text-white truncate opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 delay-100">
                        {item.title}
                    </h3>
                    </div>
                </CardContent>
                </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
