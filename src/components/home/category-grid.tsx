import Link from 'next/link';
import { CATEGORIES } from '@/lib/categories';
import { Card, CardContent } from '@/components/ui/card';

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-4 gap-3 sm:grid-cols-5 sm:gap-4">
      {CATEGORIES.map((category) => (
        <Link
          key={category.id}
          href={category.href}
          className="group"
          aria-label={`View ${category.name}`}
        >
          <Card className="transform overflow-hidden shadow-sm transition-transform duration-300 ease-in-out group-hover:-translate-y-1 group-hover:shadow-lg">
            <CardContent className="flex flex-col items-center justify-center p-3 text-center aspect-square">
              <category.icon className="mb-2 h-6 w-6 text-accent transition-colors group-hover:text-primary sm:h-7 sm:w-7" />
              <span className="text-xs font-semibold text-foreground">
                {category.name}
              </span>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}
