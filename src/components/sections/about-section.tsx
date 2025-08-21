'use client'

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const features = [
    { name: "Informer", description: "Informer et avoir le droit à la libre expression sont les piliers d'une société africaine prospère et équitable." },
    { name: "Former", description: "Encourager et susciter des vocations en journalisme. Offrir l’opportunité d’un apprentissage d’excellence." },
    { name: "Eduquer", description: "Incarner les valeurs d’intégrités, d’engagements citoyen et d’excellence." },
];

export default function AboutSection() {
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
            id="apropos"
            ref={sectionRef}
            className={cn("py-20 sm:py-32 transition-opacity duration-1000 ease-in", isVisible ? "opacity-100" : "opacity-0")}
        >
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className={cn("space-y-6 transition-all duration-1000 ease-in-out", isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0")}>
                        <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">
                            La Fondation Internationale Babou Paulin BAMOUNI
                        </h2>
                        <p className="text-lg text-muted-foreground">
                            Journaliste et écrivain burkinabè, fervent défenseur d’une Afrique libre et émancipée. Sa vie, son dévouement, son engagement citoyen, son courage, sont un océan de valeurs pour la jeunesse africaine.
                        </p>
                        <p className="text-muted-foreground">
                           Au prix de sa vie il s’est engagé aux côtés du Président Thomas SANKARA pour un Burkina Faso libre et affranchi du néocolonialisme. À travers la fondation, nous poursuivons son combat en encourageant des journalistes émergents, en favorisant l'accès à l'éducation, en célébrant la richesse culturelle du Burkina Faso et en soutenant les victimes de violences.
                        </p>
                        <div className="border-l-4 border-accent pl-4 italic">
                           <p className="font-semibold">La Fondation est un lieu d'espoir et de solidarité, un symbole de l'engagement envers un avenir meilleur pour l'Afrique et le Burkina Faso.</p>
                           <p className="mt-4 font-bold text-primary">- Céline Bagnipia BAMOUNI, Fondatrice & Présidente</p>
                        </div>
                        <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                           Rejoignez notre mission
                        </Button>
                    </div>
                    <div className={cn("space-y-8 transition-all duration-1000 ease-in-out delay-300", isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0")}>
                        <div className="relative aspect-video rounded-lg overflow-hidden shadow-xl">
                            <Image
                                src="https://placehold.co/600x400.png"
                                alt="Céline Bagnipia BAMOUNI"
                                layout="fill"
                                objectFit="cover"
                                data-ai-hint="woman portrait"
                            />
                        </div>
                        <div className="grid grid-cols-1 gap-6">
                            {features.map((feature) => (
                                <div key={feature.name} className="flex items-start">
                                    <div className="flex-shrink-0">
                                        <CheckCircle className="h-6 w-6 text-accent" />
                                    </div>
                                    <div className="ml-4">
                                        <h3 className="text-lg font-bold text-primary">{feature.name}</h3>
                                        <p className="mt-1 text-muted-foreground">{feature.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
