'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const projectGoals = [
    "Susciter des vocations en journalisme, auprès de la jeune génération et des étudiants.",
    "Faire découvrir l’œuvre journalistique de Babou Paulin BAMOUNI.",
    "Développer des programmes de formation en journalisme qui allient théorie et pratique.",
    "Encourager l’innovation dans les médias et la maîtrise des outils modernes.",
    "Promouvoir l’éthique et la responsabilité : inculquer des valeurs de rigueur, d’intégrité et d’impartialité.",
    "Renforcer la liberté de la presse et former des professionnels capables d'exercer en toute indépendance.",
    "Contribuer aux initiatives axées sur la culture, l’éducation, et le développement communautaire.",
];

export default function FoundationProjectSection() {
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

    return (
        <section
            id="projet"
            ref={sectionRef}
            className={cn("py-20 sm:py-32 bg-background transition-opacity duration-1000 ease-in", isVisible ? "opacity-100" : "opacity-0")}
        >
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className={cn("order-2 lg:order-1 transition-all duration-1000 ease-in-out delay-300", isVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0")}>
                        <Card className="shadow-xl">
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl text-primary">Les Piliers de Notre Action</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-4">
                                    {projectGoals.map((goal, index) => (
                                        <li key={index} className="flex items-start">
                                            <Check className="h-5 w-5 text-accent mr-3 mt-1 shrink-0" />
                                            <span className="text-muted-foreground">{goal}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    </div>
                     <div className={cn("order-1 lg:order-2 space-y-6 text-center lg:text-left transition-all duration-1000 ease-in-out", isVisible ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0")}>
                        <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">
                            Notre Projet : Promouvoir le Journalisme d’Excellence
                        </h2>
                        <p className="text-lg text-muted-foreground">
                            La Fondation Internationale Babou Paulin BAMOUNI, basée à Ouagadougou, a pour mission de promouvoir l'éducation, la culture et la justice sociale en Afrique. Elle œuvre pour une culture de l'information responsable en luttant contre la désinformation.
                        </p>
                        <p className="text-muted-foreground">
                            Plus qu'une simple organisation, la Fondation est un projet philanthropique qui incarne les valeurs de Babou Paulin BAMOUNI. Nous nous engageons à perpétuer son héritage en contribuant à la construction d'une Afrique plus juste, plus éclairée et plus forte.
                        </p>
                        <div className="bg-card p-6 rounded-lg border-l-4 border-accent">
                             <p className="italic text-foreground">« La Fondation Internationale Babou Paulin BAMOUNI a été créée pour honorer la mémoire du journaliste engagé qu’il a été. Ce journaliste épris de justice, de liberté et d’indépendance. Transmettre son héritage à la jeune génération et poursuivre son œuvre. »</p>
                             <p className="mt-4 font-bold text-primary text-right">- Céline Bagnipia BAMOUNI</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
