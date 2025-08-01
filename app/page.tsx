"use client";
import { useState, useEffect, useRef } from 'react';
import { Input } from "@/src/components/ui/input";
import Image from 'next/image';
import { Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const [allName, setAllName] = useState('');
  const [showWelcome, setShowWelcome] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Clear les timers existants
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    if (allName.trim()) {
      // Timer pour afficher le loader après 20s
      timerRef.current = setTimeout(() => {
        setShowLoader(true);
        setIsLoading(true);
        
        // Timer pour afficher le message après 10s supplémentaires (30s total)
        timerRef.current = setTimeout(() => {
          setShowWelcome(true);
          setIsLoading(false);
          setShowLoader(false);
        }, 10000);
        
      }, 2000);
    } else {
      setShowWelcome(false);
      setIsLoading(false);
      setShowLoader(false);
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [allName]);

  return (
    <main className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden bg-blue-800">
      {/* Le logo de kiliogene */}
      <div className="fixed bottom-8 left-8 z-0 opacity-20">
        <Image src="/LogoKiliogene.png" alt="Logo" width={1000} height={800} className="object-contain opacity-80 brightness-0 invert"/>
      </div>

      {/* Carte principale */}
      <div className="relative z-10 w-full max-w-md">
        {!showWelcome ? (
            <div className="space-y-4">
              <div className="space-y-2">
                <Input
                  id="allName"
                  type="text"
                  value={allName}
                  onChange={(e) => setAllName(e.target.value)}
                  placeholder="Saisissez votre nom et prénom"
                  className="bg-blue-800 text-white placeholder:text-white/70"
                  autoFocus
                  disabled={isLoading}
                />
              </div>

              {showLoader && (
                <div className="flex flex-col items-center justify-center py-4 space-y-2">
                  <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
                  <p className="text-sm text-white">
                    Préparation de votre accueil... {Math.ceil((30000 - (Date.now() - (timerRef.current?.startTime || Date.now()))) / 1000)}s
                  </p>
                </div>
              )}
            </div>
        ) : (
          <div className="">
            <h2 className="text-3xl font-bold text-white mb-6">
              Bonjour, {allName} !
            </h2>
            <div className="text-white space-y-3 text-lg">
              <p className="text-left">Le protocole KiDécode commence {}
                <Link href="/kidecode" className="text-white hover:text-blue-700 underline">ici</Link>
              </p>
              <p className="text-left px-15 font-medium italic">Ouvre l'œil.</p>
              <p className="text-left">Rien n'est laissé au hasard...</p>
            </div>
            
          </div>
        )}
      </div>
    </main>
  );
}