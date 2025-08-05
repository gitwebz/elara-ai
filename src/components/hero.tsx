import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Button } from './ui/button';

export function Hero() {
  return (
    <section id="home" className="w-full py-24 sm:py-32 lg:py-40 bg-background">
      <div className="container px-4 md:px-6">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-6xl xl:text-7xl/none text-primary">
                Elara Interior AI
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                From Blank Canvas to Dream Space. Upload a photo of any room and watch as our AI transforms it into a beautifully designed interior in seconds.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <a href="#generator">
                <Button size="lg" className="text-lg font-bold">
                  Start Designing Now
                </Button>
              </a>
            </div>
          </div>
          <div className="flex items-center justify-center gap-2 sm:gap-4">
            <div className="relative w-full aspect-square max-w-[400px]">
              <Image
                src="/before-room.png"
                alt="Empty room before AI design"
                fill
                className="rounded-xl object-cover shadow-2xl"
                data-ai-hint="empty room interior"
              />
               <div className="absolute inset-0 bg-black/20 rounded-xl"></div>
              <p className="absolute bottom-4 left-4 text-white font-bold text-lg">Before</p>
            </div>
            <ArrowRight className="h-8 w-8 sm:h-12 sm:w-12 text-primary shrink-0" />
            <div className="relative w-full aspect-square max-w-[400px]">
               <Image
              src="/after-room.png"
                alt="Beautifully designed room after AI"
                fill
                className="rounded-xl object-cover shadow-2xl"
                data-ai-hint="modern living room"
              />
              <div className="absolute inset-0 bg-black/20 rounded-xl"></div>
              <p className="absolute bottom-4 left-4 text-white font-bold text-lg">After</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
