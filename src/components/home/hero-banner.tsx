'use client';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function HeroBanner() {
  return (
    <Card className="overflow-hidden border-none bg-red-800/20 text-white">
      <CardContent className="relative aspect-video p-0">
        <Image
          src="https://picsum.photos/seed/gold-vault/600/300"
          alt="دستته کارت به کارت کن"
          fill
          className="object-cover opacity-30"
          data-ai-hint="gold vault"
        />
        <div className="absolute inset-0 flex flex-col justify-center p-6 space-y-3">
            <div>
                 <p className="text-lg font-bold">دستته کارت به کارت کن!</p>
                <p className="text-sm opacity-80">این دوره نوبت ۱۰ ربع سکه طلاست</p>
            </div>
          <Button className="bg-red-600 hover:bg-red-700 text-white font-bold self-start rounded-full shadow-lg">
            کارت به کارت
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
