import Link from 'next/link';
import { CreditCard, Home, ReceiptText, Wifi } from 'lucide-react';

const navItems = [
  { href: '/', icon: Home, label: 'خانه' },
  { href: '#', icon: CreditCard, label: 'کارت به کارت' },
  { href: '/charge', icon: Wifi, label: 'خرید شارژ' },
  { href: '/internet-package', icon: Wifi, label: 'بسته اینترنت' },
  { href: '/bills', icon: ReceiptText, label: 'قبض های من' },
];

export function FooterNav() {
  return (
    <footer className="sticky bottom-0 z-10 border-t bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto grid grid-cols-5 items-center justify-items-center px-2 h-20">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href} className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary transition-colors text-center">
            <item.icon className="h-6 w-6" />
            <span className="text-xs font-medium">{item.label}</span>
          </Link>
        ))}
      </div>
    </footer>
  );
}
