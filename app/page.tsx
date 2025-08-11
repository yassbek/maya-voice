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
            <Image
                src="/impactfactory_logo.png"
                alt="Maya El Tal Coaching Logo"
                width={150}
                height={40}
                priority
            />
        </div>
      </header>
      <main className="flex flex-col items-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
          Leadership coaching for navigating change.
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mb-8 text-gray-700">
          Build self-awareness, communication skills, and a clear action plan — inspired by Maya El Tal’s approach.
        </p>
        <Button onClick={handleStartClick} size="lg" className="text-lg">
          Start coaching
        </Button>
      </main>
    </div>
  );
}