'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/layout/header';
import { PageLayout } from '@/components/layout/page-layout';
import { FooterNav } from '@/components/layout/footer-nav';
import { FeaturedSlider } from '@/components/home/featured-slider';
import { CategoryGrid } from '@/components/home/category-grid';
import { Skeleton } from '@/components/ui/skeleton';

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // This effect runs only on the client
    const user = localStorage.getItem('user');
    if (!user) {
      router.replace('/signup');
    } else {
      setLoading(false);
    }
  }, [router]);

  if (loading) {
    return (
        <PageLayout>
            <div className="p-4 sm:p-6 space-y-4">
                <div className="flex justify-between items-center h-16">
                    <Skeleton className="h-10 w-10" />
                     <Skeleton className="h-8 w-8" />
                    <Skeleton className="h-10 w-10" />
                </div>
                <Skeleton className="w-full aspect-[2/1] rounded-lg" />
                <div className="grid grid-cols-4 gap-x-8 gap-y-12 py-4">
                    {[...Array(12)].map((_, i) => (
                        <div key={i} className="flex flex-col items-center gap-2">
                            <Skeleton className="w-16 aspect-square rounded-lg" />
                            <Skeleton className="h-4 w-12" />
                        </div>
                    ))}
                </div>
            </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <Header />
      <main className="flex-1 flex flex-col gap-8 p-4 sm:p-6">
        <FeaturedSlider />
        <CategoryGrid />
      </main>
      <FooterNav />
    </PageLayout>
  );
}
