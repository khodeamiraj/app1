'use client';
import Link from 'next/link';
import { Home, Search, Heart, User } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', icon: Home, label: 'خانه' },
  { href: '/visual-search', icon: Search, label: 'جستجو' },
  { href: '/favorites', icon: Heart, label: 'علاقه‌مندی‌ها' },
  { href: '/profile', icon: User, label: 'پروفایل' },
];

export function FooterNav() {
  const pathname = usePathname();

  return (
    <footer className="sticky bottom-0 z-10 border-t bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto grid grid-cols-4 items-center justify-items-center px-2 h-16">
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
              <item.icon className={cn("h-6 w-6", isActive ? "text-primary" : "text-primary")} />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </footer>
  );
}
