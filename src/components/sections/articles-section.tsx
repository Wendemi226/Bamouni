'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const articles = [
  { id: 1, title: 'Décoration à titre posthume', date: '2024-12-19', image: 'https://placehold.co/600x400.png', hint: 'medal of honor', description: 'Le Jeudi 19 décembre 2024 Babou Paulin BAMOUNI a été décoré au nom du Président du Faso a titre posthume de la médaille de Chevalier de l’Ordre de l’Etalon.' },
  { id: 2, title: 'Inauguration du Mausolée Thomas SANKARA', date: '2025-05-17', image: 'https://placehold.co/600x400.png', hint: 'memorial monument', description: 'La Présidente a assisté Le Samedi 17 mai 2025 à Ouagadougou au sein du Mémorial Thomas SANKARA, à la cérémonie officielle de l’inauguration du Mausolée Thomas SANKARA et de ses 12 Compagnons.' },
  { id: 3, title: 'Baptême de l\'Avenue Babou Paulin BAMOUNI', date: '2025-05-21', image: 'https://placehold.co/600x400.png', hint: 'street sign ceremony', description: 'Le Mercredi 21 mai 2025 à Ouagadougou est baptisée l’Avenue Babou Paulin BAMOUNI, située dans l’arrondissement n°5 du secteur 23.' },
  { id: 4, title: 'Message de Céline Bagnipia BAMOUNI', date: '2025-05-21', image: 'https://placehold.co/600x400.png', hint: 'woman speaking', description: "Discours à la cérémonie de baptême de l’Avenue Babou Paulin BAMOUNI, un hommage vibrant à son père et à son héritage." },
];

export default function ArticlesSection() {
  const [sortOrder, setSortOrder] = useState('newest');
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

  const sortedArticles = [...articles].sort((a, b) => {
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <section id="articles" ref={sectionRef} className={cn("py-20 sm:py-32 bg-card transition-opacity duration-1000 ease-in", isVisible ? "opacity-100" : "opacity-0")}>
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={cn("md:flex md:items-center md:justify-between mb-16 transition-all duration-1000 ease-in-out", isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0")}>
          <div className="text-center md:text-left mb-8 md:mb-0">
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">Actualités & Événements</h2>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              Suivez les dernières actualités et les événements marquants de la fondation.
            </p>
          </div>
          <div className="flex justify-center">
            <Select value={sortOrder} onValueChange={setSortOrder}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Trier par..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Plus récents</SelectItem>
                <SelectItem value="oldest">Plus anciens</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedArticles.map((article, index) => (
             <div key={article.id} className={cn("transition-all duration-500 ease-in-out", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10" )} style={{ transitionDelay: `${index * 150}ms`}}>
                <Card className="group overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col h-full">
                <div className="overflow-hidden">
                    <Image
                    src={article.image}
                    alt={`Image for ${article.title}`}
                    width={600}
                    height={400}
                    className="object-cover w-full h-48 transform transition-transform duration-500 group-hover:scale-110"
                    data-ai-hint={article.hint}
                    />
                </div>
                <CardHeader className="flex-grow">
                    <CardDescription className="text-accent font-semibold">{formatDate(article.date)}</CardDescription>
                    <CardTitle className="font-headline text-xl text-primary mt-2">{article.title}</CardTitle>
                    <p className="mt-2 text-sm text-muted-foreground">{article.description}</p>
                </CardHeader>
                <CardContent>
                    <Button variant="link" className="p-0 text-primary hover:text-accent">
                    Lire la suite
                    <span aria-hidden="true" className="ml-1 transition-transform group-hover:translate-x-1">→</span>
                    </Button>
                </CardContent>
                </Card>
             </div>
          ))}
        </div>
      </div>
    </section>
  );
}
