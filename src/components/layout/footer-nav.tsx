'use client';
import Link from 'next/link';
import { Home, Heart, User, Search } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import { Camera } from 'lucide-react';

const navItems = [
  { href: '/', icon: Home, label: 'خانه' },
  { href: '/favorites', icon: Heart, label: 'علاقه‌مندی‌ها' },
  { href: '/profile', icon: User, label: 'پروفایل' },
  { href: '/search', icon: Search, label: 'جستجو' },
];

export function FooterNav() {
  const pathname = usePathname();

  return (
    <footer className="sticky bottom-0 z-10 border-t bg-background/95 backdrop-blur-sm">
      <div className="relative mx-auto grid h-16 grid-cols-4 items-center justify-items-center px-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex h-full w-full flex-col items-center justify-center gap-1 text-center transition-colors hover:opacity-80",
                isActive ? "text-primary" : "text-muted-foreground"
              )}
            >
              <item.icon className={cn("h-6 w-6")} />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
        <div className="absolute -top-8 flex w-full justify-center">
            <Button asChild size="icon" className="h-16 w-16 rounded-full border-4 border-background shadow-lg">
                <Link href="/visual-search">
                    <Camera className="h-8 w-8"/>
                    <span className="sr-only">جستجوی بصری</span>
                </Link>
            </Button>
        </div>
      </div>
    </footer>
  );
}
