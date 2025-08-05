import InteriorDesignClient from "@/components/interior-design-client";
import { Documentation } from "@/components/documentation";
import { Hero } from "@/components/hero";
import { Introduction } from "@/components/introduction";
import { Team } from "@/components/team";
import { Separator } from "@/components/ui/separator";


export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <Hero />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-32">
        <Introduction />
        <Separator />
        <div id="generator" className="scroll-mt-20">
          <h2 className="text-4xl font-bold text-center mb-12">AI Interior Design Generator</h2>
          <InteriorDesignClient />
        </div>
        <Separator />
        <Documentation />
        <Separator />
        <Team />
      </main>
    </div>
  );
}
