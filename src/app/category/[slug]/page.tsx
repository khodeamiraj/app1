import { Header } from '@/components/layout/header';
import { PageLayout } from '@/components/layout/page-layout';
import { CATEGORIES } from '@/lib/categories';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = CATEGORIES.find(c => c.id === params.slug);

  if (!category) {
    notFound();
  }

  return (
    <PageLayout>
      <Header />
      <main className="flex-1 overflow-y-auto bg-background p-4 sm:p-6">
        <div className="flex items-center gap-4 mb-6">
          <Button asChild variant="outline" size="icon">
            <Link href="/">
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <h1 className="font-headline text-2xl font-bold">{category.name}</h1>
        </div>
        <div className="flex h-64 items-center justify-center rounded-lg border-2 border-dashed">
          <p className="text-muted-foreground">محصولات به زودی اضافه خواهند شد...</p>
        </div>
      </main>
    </PageLayout>
  );
}
