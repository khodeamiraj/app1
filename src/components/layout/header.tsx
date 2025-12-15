import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { AppLogo } from '../icons/app-logo';
import { Menu, QrCode, Search } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-10">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="icon">
            <Link href="/search">
              <Search className="h-6 w-6 text-foreground" />
              <span className="sr-only">جستجو</span>
            </Link>
          </Button>
          <Button asChild variant="ghost" size="icon">
            <Link href="/qr-scan">
              <QrCode className="h-6 w-6 text-foreground" />
              <span className="sr-only">اسکن QR</span>
            </Link>
          </Button>
        </div>
        <Link href="/" className="flex items-center gap-2 text-foreground transition-opacity hover:opacity-80">
          <AppLogo className="h-8 w-8 text-primary" />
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
