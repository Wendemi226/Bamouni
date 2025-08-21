'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { MapPin, Phone, Mail, Users, Send } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { subscribeToNewsletter } from '@/app/actions';


const newsletterSchema = z.object({
  email: z.string().email({ message: "Veuillez entrer une adresse e-mail valide." }),
});

type NewsletterFormValues = z.infer<typeof newsletterSchema>;

export default function Footer() {
    const [visitorCount, setVisitorCount] = useState<number | null>(null);
    const { toast } = useToast();
    const form = useForm<NewsletterFormValues>({
        resolver: zodResolver(newsletterSchema),
        defaultValues: {
            email: '',
        },
    });

    useEffect(() => {
        // This is a simulation. In a real application, you'd fetch this from a server.
        // We generate a random-ish number to simulate a visitor count.
        const seed = new Date().toDateString(); // Change daily
        let hash = 0;
        for (let i = 0; i < seed.length; i++) {
            const char = seed.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash |= 0; // Convert to 32bit integer
        }
        const baseCount = 1000;
        const randomAddition = Math.abs(hash) % 500;
        setVisitorCount(baseCount + randomAddition);
    }, []);

    const onSubmit = async (data: NewsletterFormValues) => {
        const result = await subscribeToNewsletter(data);
        if (result.success) {
            toast({
                title: 'Inscription réussie',
                description: "Merci de vous être abonné à notre newsletter.",
            });
            form.reset();
        } else {
            toast({
                variant: 'destructive',
                title: 'Erreur',
                description: result.message || 'Une erreur est survenue.',
            });
        }
    };


  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-muted-foreground">
          <div>
            <h3 className="font-headline text-lg font-bold text-primary mb-4">Fondation Internationale Babou Paulin BAMOUNI</h3>
            <p className="text-sm">Perpétuer un héritage de courage, d'intégrité et de dévouement pour l'Afrique.</p>
             <div className="mt-6">
                <h3 className="font-headline text-lg font-bold text-primary mb-4">Visiteurs</h3>
                 <div className="flex items-center space-x-2">
                    <Users className="h-5 w-5 text-accent" />
                    {visitorCount !== null ? (
                        <p className="text-lg font-bold">{visitorCount.toLocaleString('fr-FR')}</p>
                    ) : (
                         <p className="text-lg font-bold">Chargement...</p>
                    )}
                </div>
            </div>
          </div>
          <div>
            <h3 className="font-headline text-lg font-bold text-primary mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start">
                <MapPin className="h-4 w-4 mr-2 mt-1 shrink-0" />
                <span>Secteur 4, Cité AN II, Villa 193, Rue Souleymane DRABO Ouagadougou Burkina Faso</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-4 w-4 mr-2" />
                <a href="tel:+22605868686" className="hover:text-primary">+226 05 86 86 86</a>
              </li>
              <li className="flex items-center">
                <Mail className="h-4 w-4 mr-2" />
                <a href="mailto:infos@paulinbamouni.org" className="hover:text-primary">infos@paulinbamouni.org</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline text-lg font-bold text-primary mb-4">Liens Rapides</h3>
            <ul className="space-y-2 text-sm">
                <li><Link href="/" className="hover:text-primary">Accueil</Link></li>
                <li><Link href="/fondation" className="hover:text-primary">La Fondation</Link></li>
                <li><Link href="/biographie" className="hover:text-primary">Biographie</Link></li>
                <li><Link href="/actualites" className="hover:text-primary">Actualités</Link></li>
                <li><Link href="/livre-d-or" className="hover:text-primary">Livre d'Or</Link></li>
            </ul>
          </div>
           <div>
            <h3 className="font-headline text-lg font-bold text-primary mb-4">Newsletter</h3>
            <p className="text-sm mb-4">Restez informé de nos dernières actualités et initiatives.</p>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="flex space-x-2">
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem className="flex-grow">
                                <FormControl>
                                    <Input placeholder="Votre e-mail" {...field} className="bg-background" />
                                </FormControl>
                                <FormMessage className="text-xs" />
                            </FormItem>
                        )}
                    />
                    <Button type="submit" size="icon" className="bg-accent text-accent-foreground hover:bg-accent/90 shrink-0" disabled={form.formState.isSubmitting}>
                        <Send className="h-4 w-4" />
                    </Button>
                </form>
            </Form>
          </div>
        </div>
        <div className="border-t mt-8 pt-6 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Fondation Internationale Babou Paulin BAMOUNI. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
