'use client';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function HeroBanner() {
  return (
    <Card className="overflow-hidden border-none bg-primary/10 text-foreground">
      <CardContent className="relative aspect-[16/10] p-0 sm:aspect-video">
        <Image
          src="https://images.unsplash.com/photo-1588569429713-a44a4e8c611b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80"
          alt="قطعه خود را با یک عکس پیدا کنید"
          fill
          className="object-cover opacity-20"
          data-ai-hint="car engine machine"
        />
        <div className="absolute inset-0 flex flex-col items-start justify-end p-6 space-y-4">
          <div>
            <p className="text-xl font-bold">قطعه مورد نظرت رو پیدا نکردی؟</p>
            <p className="text-sm opacity-80 max-w-sm">
              از قطعه مورد نظرت عکس بگیر و جستجو کن، ما پیداش میکنیم!
            </p>
          </div>
          <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold self-start rounded-full shadow-lg">
            <Link href="/visual-search">
              شروع جستجوی بصری
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
