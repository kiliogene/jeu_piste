import { ReactNode } from 'react';
import { TabLink } from '@/src/components/tablink';

export default function Navbar({
  children,
}: {
  children: ReactNode;
}) {
  return (
    
    <div className="min-h-screen bg-white text-blue-800">
      {/* Navigation avec onglets */}
      <nav className="border-b border-blue-200">
        <div className="container mx-auto flex">
          {/* <TabLink href="/kidecode" label="Accueil"></TabLink> */}
          <TabLink href="/kidecode/kidefi" label="KiDéfi" />
          <TabLink href="/kidecode/kiteam" label="KiTeam" />
          <TabLink href="/kidecode/kiparcours" label="KiParcours" />
        </div>
      </nav>

      {/* Contenu de la page */}
      <main className="container mx-auto py-12 px-4">
        {children}
      </main>
    </div>
  );
}