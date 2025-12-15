'use client';
import { CATEGORIES } from '@/lib/categories';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';

export function CategoryGrid() {
  return (
    <div className="px-4 sm:px-6">
      <div className="flex items-center justify-between mb-2">
        <h2 className="font-headline text-lg font-bold">دسته‌بندی‌ها</h2>
      </div>
      <div className="grid grid-cols-4 gap-3">
        {CATEGORIES.slice(0, 8).map((category, index) => (
          <Link
            href={category.href}
            key={category.id}
            className="group flex flex-col items-center gap-2 text-center"
          >
            <Card
              className="w-full aspect-square flex items-center justify-center transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1 rounded-lg"
              style={{
                backgroundColor: `hsl(var(--chart-${index + 1}))`,
                color: 'hsl(var(--primary-foreground))',
              }}
            >
              <CardContent className="p-0">
                <category.icon className="h-7 w-7" />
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
