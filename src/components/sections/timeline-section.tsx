'use client';

import { useEffect, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';

const timelineEvents = [
  {
    date: '1957',
    title: 'Début de la scolarité',
    description: 'Inscrit à l’école primaire de la mission catholique de Réo contre l’avis de son grand-père paternel, puis à l’école primaire Saint Vincent de Paul de Bobo-Dioulasso.',
    icon: 'School',
  },
  {
    date: '1975',
    title: 'Engagement Syndical',
    description: 'Il devient une figure de proue du mouvement syndical, luttant pour les droits des travailleurs voltaïques.',
    icon: 'Fist',
  },
  {
    date: '1983',
    title: 'Révolution d\'Août',
    description: 'Un acteur clé de la révolution, il contribue à la mise en place de nouvelles structures politiques et sociales aux côtés du Président Thomas SANKARA.',
    icon: 'Megaphone',
  },
  {
    date: '1987',
    title: 'Exil et Résistance',
    description: 'Contraint à l\'exil, il continue son combat politique à l\'étranger, organisant la résistance et prônant la démocratie.',
    icon: 'Plane',
  },
  {
    date: '1992',
    title: 'Retour au Burkina Faso',
    description: 'Son retour marque une nouvelle phase de son engagement, se concentrant sur la consolidation de la démocratie.',
    icon: 'Home',
  },
  {
    date: '2023',
    title: 'Décès à Ouagadougou',
    description: 'Il s\'éteint, laissant derrière lui un héritage immense et une inspiration pour les générations futures.',
    icon: 'HeartCrack',
  },
];

const icons: { [key: string]: React.ElementType } = {
  School: (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 22v-4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v4" /><path d="M18 10.5V16" /><path d="M6 10.5V16" /><path d="M2 16h20" /><path d="M18 6a4 4 0 0 0-4-4h-4a4 4 0 0 0-4 4" /><path d="M10 2v4" /><path d="M14 2v4" /><path d="M4 10.5h16" />
    </svg>
  ),
  Fist: (props) => (
     <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.5 1S17 2.5 17 5s-1.5 4-1.5 4-1.5 4-6.5 4H3v-6.5S2 8 4.5 8s3-1.5 3-1.5S9 5 11.5 5s3-4 3-4"/>
        <path d="M17 5a2 2 0 0 0-2-2h-1a2 2 0 0 0-2 2"/>
    </svg>
  ),
  Megaphone: (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 11 18-5v12L3 14v-3z" /><path d="M11.6 16.8a3 3 0 0 1-5.8-1.6" /><path d="M15 8.5V17" />
    </svg>
  ),
  Plane: (props) => (
     <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1.5-1.5-3-1-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>
    </svg>
  ),
  Home: (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  ),
  HeartCrack: (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /><path d="m16 14-4-4-4 4" />
    </svg>
  ),
};

export default function TimelineSection() {
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-visible', 'true');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    itemsRef.current.forEach((item) => {
      if (item) observer.observe(item);
    });

    return () => {
      itemsRef.current.forEach((item) => {
        if (item) observer.unobserve(item);
      });
    };
  }, []);

  return (
    <section id="biographie" className="py-20 sm:py-32 bg-card">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">Biographie</h2>
           <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">Fils de paysans, Babou Paulin BAMOUNI s’est élevé au-dessus de son milieu d'origine à force d’abnégation et de courage.</p>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 top-0 h-full w-0.5 bg-border -translate-x-1/2" aria-hidden="true"></div>
          
          <div className="space-y-16">
            {timelineEvents.map((event, index) => {
              const Icon = icons[event.icon];
              return (
                <div
                  key={index}
                  ref={el => itemsRef.current[index] = el}
                  data-visible="false"
                  className={cn(
                    "relative flex items-center transition-all duration-700 ease-out",
                    "opacity-0 transform translate-y-8",
                    "[&[data-visible=true]]:opacity-100 [&[data-visible=true]]:translate-y-0",
                    index % 2 === 0 ? "justify-start" : "justify-end"
                  )}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className={cn("w-full md:w-5/12", index % 2 === 0 ? "md:pr-8" : "md:pl-8")}>
                    <Card className={cn(
                      "shadow-lg hover:shadow-xl transition-shadow",
                      index % 2 === 0 ? "text-left" : "md:text-right"
                    )}>
                      <CardHeader>
                        <CardTitle className="text-accent font-bold font-headline text-2xl">{event.date}</CardTitle>
                        <p className="text-xl font-semibold text-primary">{event.title}</p>
                      </CardHeader>
                      <CardContent>
                        <CardDescription>{event.description}</CardDescription>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-background rounded-full border-2 border-accent flex items-center justify-center">
                    <Icon className="w-5 h-5 text-accent" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="text-center mt-16">
            <Button size="lg" className="bg-primary hover:bg-primary/90">En savoir plus sur sa vie</Button>
        </div>
      </div>
    </section>
  );
}
