"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function StartPage() {
  const router = useRouter();

  const handleStartClick = () => {
    // Leite den Nutzer zur Vorbereitungsseite weiter.
    router.push('/preparation');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-4 bg-[#FDFCF7]">
      <header className="absolute top-0 left-0 w-full p-4">
        <div className="flex items-center">
            {/* Das Logo sollte in deinem public-Ordner liegen */}
            <Image
                src="/impactfactory_logo.png" 
                alt="Impact Factory Logo"
                width={150}
                height={40}
                priority
            />
        </div>
      </header>
      <main className="flex flex-col items-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
          Bring deine Impact-Idee auf das nächste Level.
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mb-8 text-gray-700">
          Du willst mit deinem Social Startup nachhaltige Wirkung erzielen? Unser
          Accelerator-Programm unterstützt dich mit Expertise, Netzwerk und
          Ressourcen. Starte jetzt deine Bewerbung und zeig uns dein Potenzial.
        </p>
        <Button onClick={handleStartClick} size="lg" className="text-lg">
          Bewerbung starten
        </Button>
      </main>
    </div>
  );
}