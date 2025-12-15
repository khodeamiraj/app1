import Link from 'next/link';
import { Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EngineIcon } from '../icons/engine-icon';

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 text-foreground transition-opacity hover:opacity-80">
          <EngineIcon className="h-7 w-7 text-primary" />
          <h1 className="font-headline text-2xl font-bold">AutoPartz</h1>
        </Link>
        <Button asChild variant="ghost" size="icon">
          <Link href="/visual-search">
            <Camera className="h-6 w-6 text-accent" />
            <span className="sr-only">Visual Search</span>
          </Link>
        </Button>
      </div>
    </header>
  );
}
