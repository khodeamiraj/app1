'use client';
import { CATEGORIES } from '@/lib/categories';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';

export function CategoryGrid() {
  return (
    <div className="flex-1 flex flex-col justify-center">
      <div className="grid grid-cols-4 gap-x-6 gap-y-8">
        {CATEGORIES.map((category, index) => (
          <Link
            href={category.href}
            key={category.id}
            className="group flex flex-col items-center text-center gap-2"
          >
            <Card
              className="w-full aspect-square flex items-center justify-center transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1 rounded-lg border-muted/50"
              style={{
                backgroundColor: 'hsl(0 0% 0%)',
              }}
            >
              <CardContent className="p-0">
                <category.icon
                  className="h-7 w-7"
                  style={{
                    color: `hsl(var(--primary))`,
                  }}
                />
              </CardContent>
            </Card>
            <span className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors">{category.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
