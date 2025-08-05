import { Sofa } from 'lucide-react';

export function AppLogo() {
  return (
    <div className="flex items-center gap-3">
      <div className="bg-primary text-primary-foreground p-2 rounded-lg">
        <Sofa className="h-6 w-6" />
      </div>
      <h1 className="text-2xl font-bold text-foreground">Elara Interior AI</h1>
    </div>
  );
}
