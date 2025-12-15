import { Header } from '@/components/layout/header';
import { PageLayout } from '@/components/layout/page-layout';
import { FeaturedSlider } from '@/components/home/featured-slider';
import { CategoryGrid } from '@/components/home/category-grid';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  return (
    <PageLayout>
      <Header />
      <main className="flex-1 overflow-y-auto bg-background">
        <div className="space-y-6 py-6 sm:space-y-8 sm:py-8">
          <FeaturedSlider />
          <div className="container mx-auto px-4">
             <h2 className="mb-4 font-headline text-xl font-semibold text-foreground">
              همه دسته بندی ها
            </h2>
            <CategoryGrid />
          </div>
        </div>
      </main>
    </PageLayout>
  );
}
