'use client';
import { Header } from '@/components/layout/header';
import { PageLayout } from '@/components/layout/page-layout';
import { FooterNav } from '@/components/layout/footer-nav';
import { FeaturedSlider } from '@/components/home/featured-slider';
import { CategoryGrid } from '@/components/home/category-grid';

export default function Home() {
  return (
    <PageLayout>
      <Header />
      <main className="flex-1 flex flex-col justify-center gap-8 p-4 sm:p-6">
        <FeaturedSlider />
        <CategoryGrid />
      </main>
      <FooterNav />
    </PageLayout>
  );
}
