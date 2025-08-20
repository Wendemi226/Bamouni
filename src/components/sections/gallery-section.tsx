'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Camera, Video, FileText } from 'lucide-react';

const galleryItems = [
  { id: 1, type: 'Photo', src: 'https://placehold.co/600x400.png', title: 'Discours à la nation', hint: 'man speaking' },
  { id: 2, type: 'Vidéo', src: 'https://placehold.co/600x400.png', title: 'Interview exclusive', hint: 'man interview' },
  { id: 3, type: 'Document', src: 'https://placehold.co/600x400.png', title: 'Manifeste politique', hint: 'historic document' },
  { id: 4, type: 'Photo', src: 'https://placehold.co/600x400.png', title: 'Rencontre avec des étudiants', hint: 'community meeting' },
  { id: 5, type: 'Photo', src: 'https://placehold.co/600x400.png', title: 'Portrait officiel', hint: 'official portrait' },
  { id: 6, type: 'Vidéo', src: 'https://placehold.co/600x400.png', title: 'Documentaire biographique', hint: 'documentary film' },
  { id: 7, type: 'Document', src: 'https://placehold.co/600x400.png', title: 'Lettre ouverte', hint: 'handwritten letter' },
  { id: 8, type: 'Photo', src: 'https://placehold.co/600x400.png', title: 'Moment de réflexion', hint: 'man thinking' },
];

const filters = ['Tout', 'Photo', 'Vidéo', 'Document'];

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState('Tout');

  const filteredItems = galleryItems.filter(
    (item) => activeFilter === 'Tout' || item.type === activeFilter
  );
  
  const getIconForType = (type: string) => {
    switch (type) {
      case 'Photo': return <Camera className="h-4 w-4 mr-2" />;
      case 'Vidéo': return <Video className="h-4 w-4 mr-2" />;
      case 'Document': return <FileText className="h-4 w-4 mr-2" />;
      default: return null;
    }
  }

  return (
    <section id="galerie" className="py-20 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">Galerie Interactive</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Explorez les archives visuelles et écrites de sa vie.
          </p>
        </div>

        <div className="flex justify-center mb-12">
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
                {filter}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <Card key={item.id} className="overflow-hidden group relative shadow-md hover:shadow-xl transition-all duration-300">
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
          ))}
        </div>
      </div>
    </section>
  );
}
