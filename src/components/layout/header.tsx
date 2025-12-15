import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';
import { AppLogo } from '../icons/app-logo';

export function Header() {
  return (
    <header className="sticky top-0 z-20 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="w-10"></div>
        <Link href="/" className="flex items-center gap-2 text-foreground transition-opacity hover:opacity-80">
          <AppLogo className="h-10 w-10 text-primary" />
        </Link>
        <Button asChild variant="ghost" size="icon">
          <Link href="/menu">
            <Menu className="h-6 w-6 text-foreground" />
            <span className="sr-only">منو</span>
          </Link>
        </Button>
      </div>
    </header>
  );
}
