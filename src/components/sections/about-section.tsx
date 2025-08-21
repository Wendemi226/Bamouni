'use client'

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

const features = [
    { name: "Informer", description: "Informer et avoir le droit à la libre expression sont les piliers d'une société africaine prospère et équitable." },
    { name: "Former", description: "Encourager et susciter des vocations en journalisme. Offrir l’opportunité d’un apprentissage d’excellence." },
    { name: "Eduquer", description: "Incarner les valeurs d’intégrités, d’engagements citoyen et d’excellence." },
];

export default function AboutSection() {
    return (
        <section id="apropos" className="py-20 sm:py-32">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="space-y-6">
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
                    <div className="space-y-8">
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
