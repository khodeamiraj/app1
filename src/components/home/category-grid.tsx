'use client';
import { CATEGORIES } from '@/lib/categories';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export function CategoryGrid() {
  return (
    <div className="px-4 sm:px-6">
      <div className="flex items-center justify-between mb-2">
        <h2 className="font-headline text-lg font-bold">دسته‌بندی‌ها</h2>
        <Button asChild variant="link" className="text-primary pr-0">
          <Link href="/categories">
            <span className="mr-1 text-sm">مشاهده همه</span>
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
      </div>
      <div className="grid grid-cols-4 gap-3">
        {CATEGORIES.slice(0, 8).map((category) => (
          <Link
            href={category.href}
            key={category.id}
            className="group flex flex-col items-center gap-2 text-center"
          >
            <Card className="w-full aspect-square flex items-center justify-center bg-card hover:bg-accent transition-colors rounded-lg">
              <CardContent className="p-0">
                <category.icon className="h-7 w-7 text-primary" />
              </CardContent>
            </Card>
            <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground">
              {category.name}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
