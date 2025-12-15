'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Menu, User, Wallet } from 'lucide-react';
import { AppLogo } from '../icons/app-logo';
import { useEffect, useState } from 'react';

type UserData = {
  name: string;
  province: string;
};

export function Header() {
  const [user, setUser] = useState<UserData | null>(null);
  const [walletBalance, setWalletBalance] = useState(0);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error('Failed to parse user data from localStorage', e);
      }
    }
    
    // Simulate fetching wallet balance
    const storedBalance = localStorage.getItem('walletBalance');
    if (storedBalance) {
      setWalletBalance(JSON.parse(storedBalance));
    }

  }, []);

  return (
    <header className="sticky top-0 z-20 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <Button asChild variant="ghost" size="icon">
            <Link href="/profile">
              <User className="h-6 w-6 text-foreground" />
              <span className="sr-only">پروفایل</span>
            </Link>
          </Button>
          {user ? (
              <div className="flex flex-col items-start">
                  <p className="text-sm font-semibold">{user.name}</p>
                  <div className="flex items-center gap-4 mt-1">
                      <p className="text-xs text-muted-foreground">{user.province}</p>
                      <Link href="/wallet" className="flex items-center justify-center gap-1 text-xs text-primary">
                          <Wallet className="h-3 w-3"/>
                          <span>{walletBalance.toLocaleString('fa-IR')} تومان</span>
                      </Link>
                  </div>
              </div>
          ) : (
             <Link href="/" className="flex items-center gap-2 text-foreground transition-opacity hover:opacity-80">
              <AppLogo className="h-10 w-10 text-primary" />
            </Link>
          )}
        </div>

        <div className="w-10 text-left">
          <Button asChild variant="ghost" size="icon">
            <Link href="/menu">
              <Menu className="h-6 w-6 text-foreground" />
              <span className="sr-only">منو</span>
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
