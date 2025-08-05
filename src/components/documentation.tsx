import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { Badge } from "./ui/badge";

export function Documentation() {
  return (
    <section id="documentation" className="w-full max-w-4xl mx-auto scroll-mt-20">
      <h2 className="text-4xl font-bold text-center mb-12">How It Works</h2>
      <div className="bg-card border p-6 rounded-lg shadow-sm">
        <p className="text-muted-foreground mb-6 text-center">
          This project was built with a modern, production-ready tech stack. Here's a breakdown of the core technologies we used to bring Elara Interior AI to life.
        </p>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger className="text-lg font-semibold">Next.js</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              <Badge variant="secondary" className="mb-2">Frontend Framework</Badge>
              <p>
                We chose Next.js, a powerful React framework, to build our user interface. It allowed us to create a fast, server-rendered application, which is crucial for a smooth user experience. We utilized the App Router for clean, file-based routing and component management.
              </p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger className="text-lg font-semibold">Google Gemini API</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              <Badge variant="secondary" className="mb-2">AI Integration</Badge>
              <p>
                The core AI functionality is powered by Google's state-of-the-art Gemini Pro model. As a team, we directly integrated with the Gemini API to build the generative features from the ground up. This involved carefully engineering prompts to translate user selections into detailed instructions for the AI, ensuring the generation of high-quality, realistic interior designs.
              </p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger className="text-lg font-semibold">Tailwind CSS & ShadCN/UI</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              <Badge variant="secondary" className="mb-2">Styling & Components</Badge>
              <p>
                For the visual design, we used Tailwind CSS, a utility-first CSS framework that enabled us to rapidly develop a custom and responsive UI. Our components (like this accordion) are from ShadCN/UI, which provided a solid foundation of accessible and well-designed building blocks.
              </p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-4">
            <AccordionTrigger className="text-lg font-semibold">Vercel</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
             <Badge variant="secondary" className="mb-2">Deployment & Hosting</Badge>
              <p>
                To share our project with the world, we deployed it on Vercel. Their platform is optimized for Next.js applications and made the deployment process seamless, allowing us to connect our GitHub repository for continuous integration and delivery.
              </p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  )
}
