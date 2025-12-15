import { Header } from '@/components/layout/header';
import { PageLayout } from '@/components/layout/page-layout';
import { FooterNav } from '@/components/layout/footer-nav';
import { FeaturedSlider } from '@/components/home/featured-slider';
import { CategoryGrid } from '@/components/home/category-grid';

export default function Home() {
  return (
    <PageLayout>
      <Header />
      <main className="flex-1 overflow-y-auto bg-background">
        <div className="space-y-6 py-6 sm:space-y-8">
          <FeaturedSlider />
          <CategoryGrid />
        </div>
      </main>
      <FooterNav />
    </PageLayout>
  );
}
