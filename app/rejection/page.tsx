"use client";

import Image from "next/image";

export default function RejectionPage() {

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-[#FDFCF7] text-center p-4 relative">
      <header className="absolute top-0 left-0 w-full p-6">
        <div className="container mx-auto">
          <Image src="/impactfactory_logo.png" alt="Maya El Tal Coaching Logo" height={40} width={160} className="h-8 md:h-10 w-auto" />
        </div>
      </header>
      <main className="flex flex-col items-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-5 text-gray-900 leading-tight">Thanks for participating!</h1>
        <p className="text-lg text-gray-600 mb-10 max-w-2xl">
          Take time to reflect on your conversation and apply the recommendations. If you’d like,
          repeat the session in a few weeks to gauge progress and sharpen your action plan.
        </p>
        
      </main>
    </div>
  );
}