'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import Autoplay from "embla-carousel-autoplay";
import { Button } from '../ui/button';
import { CATEGORIES } from '@/lib/categories';

const slides = [
    {
        title: 'فروش ویژه قطعات موتور',
        description: 'تا 30% تخفیف برای قطعات منتخب موتور',
        link: '/category/engine-parts',
        linkText: 'مشاهده محصولات',
        imageUrl: CATEGORIES.find(c => c.id === 'engine-parts')?.image.src ?? "https://images.unsplash.com/photo-1588569429713-a44a4e8c611b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80",
        imageHint: CATEGORIES.find(c => c.id === 'engine-parts')?.image.hint ?? "car engine machine"
    },
    {
        title: 'فروش ویژه قطعات بدنه',
        description: 'تا 20% تخفیف برای تمامی قطعات بدنه خودروهای داخلی',
        link: '/category/body-parts',
        linkText: 'مشاهده محصولات',
        imageUrl: CATEGORIES.find(c => c.id === 'body-parts')?.image.src ?? "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80",
        imageHint: CATEGORIES.find(c => c.id === 'body-parts')?.image.hint ?? "yellow sports car"
    },
    {
        title: 'بهترین قیمت برای سیستم ترمز',
        description: 'قطعات سیستم ترمز خود را با اطمینان و بهترین قیمت بخرید',
        link: '/category/brake-system',
        linkText: 'مشاهده محصولات',
        imageUrl: CATEGORIES.find(c => c.id === 'brake-system')?.image.src ?? "https://picsum.photos/seed/brakes/1200/800",
        imageHint: CATEGORIES.find(c => c.id === 'brake-system')?.image.hint ?? "brake disc"
    }
]

export function FeaturedSlider() {
    const plugin = React.useRef(
        Autoplay({ delay: 5000, stopOnInteraction: true })
    )

  return (
    <Carousel
      plugins={[plugin.current]}
      className="w-full"
      onMouseEnter={plugin.current.stop}
      onMouseLeave={plugin.current.reset}
      opts={{
        loop: true,
        direction: 'rtl',
      }}
    >
      <CarouselContent>
        {slides.map((slide, index) => (
          <CarouselItem key={index}>
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg sm:aspect-video bg-primary/10">
              <Image
                src={slide.imageUrl}
                alt={slide.title}
                fill
                className="object-cover opacity-20"
                data-ai-hint={slide.imageHint}
              />
              <div className="absolute inset-0 flex flex-col items-start justify-end p-6 space-y-4 text-foreground">
                <div>
                  <p className="text-xl font-bold">{slide.title}</p>
                  <p className="text-sm opacity-80 max-w-sm">
                    {slide.description}
                  </p>
                </div>
                <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold self-start rounded-full shadow-lg">
                  <Link href={slide.link}>
                    {slide.linkText}
                  </Link>
                </Button>
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}
