import { MapPin, Phone, Mail } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-muted-foreground">
          <div>
            <h3 className="font-headline text-lg font-bold text-primary mb-4">Fondation Internationale Babou Paulin BAMOUNI</h3>
            <p className="text-sm">Perpétuer un héritage de courage, d'intégrité et de dévouement pour l'Afrique.</p>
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
            <h3 className="font-headline text-lg font-bold text-primary mb-4">Notre Mission</h3>
            <p className="text-sm">Promouvoir le journalisme d’excellence, l'éducation, la culture et la justice sociale en Afrique.</p>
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
