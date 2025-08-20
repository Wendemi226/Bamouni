'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';

const articles = [
  { id: 1, title: 'L\'Héritage Politique de Bamouni', date: '2024-05-20', image: 'https://placehold.co/600x400.png', hint: 'political analysis' },
  { id: 2, title: 'Commémoration Annuelle', date: '2024-03-15', image: 'https://placehold.co/600x400.png', hint: 'memorial event' },
  { id: 3, title: 'Analyse de ses écrits', date: '2023-12-01', image: 'https://placehold.co/600x400.png', hint: 'books analysis' },
  { id: 4, title: 'Influence sur la jeunesse', date: '2024-01-10', image: 'https://placehold.co/600x400.png', hint: 'youth inspiration' },
  { id: 5, title: 'Le leader syndical', date: '2023-11-05', image: 'https://placehold.co/600x400.png', hint: 'protest rally' },
  { id: 6, title: 'Une vision pour l\'Afrique', date: '2024-04-22', image: 'https://placehold.co/600x400.png', hint: 'african map' },
];

export default function ArticlesSection() {
  const [sortOrder, setSortOrder] = useState('newest');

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
    <section id="articles" className="py-20 sm:py-32 bg-card">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:justify-between mb-16">
          <div className="text-center md:text-left mb-8 md:mb-0">
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">Articles & Événements</h2>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              Ressources et analyses sur sa vie et son œuvre.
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
          {sortedArticles.map((article) => (
            <Card key={article.id} className="group overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col">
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
              </CardHeader>
              <CardContent>
                <Button variant="link" className="p-0 text-primary hover:text-accent">
                  Lire la suite
                  <span aria-hidden="true" className="ml-1 transition-transform group-hover:translate-x-1">→</span>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
