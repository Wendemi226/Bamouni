'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { submitTribute } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';


const tributeSchema = z.object({
  name: z.string().min(2, { message: 'Le nom doit contenir au moins 2 caractères.' }),
  message: z.string().min(10, { message: 'Le message doit contenir au moins 10 caractères.' }),
});

type TributeFormValues = z.infer<typeof tributeSchema>;

const sampleTributes = [
    { name: 'Aïssatou D.', message: "Un homme d'une intégrité rare. Son combat nous inspire chaque jour." },
    { name: 'Moussa K.', message: "Il nous a appris à ne jamais baisser les bras. Repose en paix, camarade." },
    { name: 'Fatoumata S.', message: "Son héritage vivra éternellement à travers nos luttes. Merci pour tout." },
];

export default function TributeSection() {
  const { toast } = useToast();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  
  const form = useForm<TributeFormValues>({
    resolver: zodResolver(tributeSchema),
    defaultValues: {
      name: '',
      message: '',
    },
  });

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

  const onSubmit = async (data: TributeFormValues) => {
    const result = await submitTribute(data);
    if (result.success) {
      toast({
        title: 'Hommage envoyé',
        description: 'Merci pour votre contribution.',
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
    <section id="hommages" ref={sectionRef} className={cn("py-20 sm:py-32 transition-opacity duration-1000 ease-in", isVisible ? "opacity-100" : "opacity-0")}>
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={cn("text-center mb-16 transition-all duration-1000 ease-in-out", isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0")}>
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">Livre d'Or</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Laissez un message en hommage à sa mémoire.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className={cn("transition-all duration-1000 ease-in-out", isVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0")}>
                <h3 className="font-headline text-3xl font-bold text-primary mb-8">Derniers hommages</h3>
                <div className="space-y-6">
                    {sampleTributes.map((tribute, index) => (
                        <Card key={index} className="bg-card/50 border-l-4 border-accent">
                            <CardContent className="p-6 flex items-start space-x-4">
                               <Avatar>
                                   <AvatarFallback className="bg-primary text-primary-foreground">{tribute.name.charAt(0)}</AvatarFallback>
                               </Avatar>
                               <div className="flex-1">
                                    <p className="italic text-foreground/90">"{tribute.message}"</p>
                                    <p className="mt-4 font-semibold text-right text-primary">- {tribute.name}</p>
                               </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
            <Card className={cn("p-8 shadow-lg transition-all duration-1000 ease-in-out delay-300", isVisible ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0")}>
                <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Votre nom</FormLabel>
                        <FormControl>
                            <Input placeholder="Jean Dupont" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Votre message</FormLabel>
                        <FormControl>
                            <Textarea
                            placeholder="Écrivez votre hommage ici..."
                            rows={6}
                            {...field}
                            />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting ? 'Envoi en cours...' : 'Laisser un hommage'}
                    </Button>
                </form>
                </Form>
            </Card>
        </div>
      </div>
    </section>
  );
}
