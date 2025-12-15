import Link from 'next/link';
import { CATEGORIES } from '@/lib/categories';
import { Card, CardContent } from '@/components/ui/card';

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-4 gap-3 sm:gap-4">
      {CATEGORIES.map((category) => (
        <Link
          key={category.id}
          href={category.href}
          className="group"
          aria-label={`View ${category.name}`}
        >
          <Card className="transform overflow-hidden shadow-none transition-transform duration-300 ease-in-out group-hover:-translate-y-1 bg-card border-none">
            <CardContent className="flex flex-col items-center justify-center p-3 text-center aspect-square">
              <div className="flex items-center justify-center h-12 w-12 rounded-2xl mb-2">
                <category.icon className="h-8 w-8 text-primary transition-colors" />
              </div>
              <span className="text-xs font-semibold text-foreground leading-tight text-center">
                {category.name}
              </span>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}
