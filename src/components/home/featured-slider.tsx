'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { CATEGORIES } from '@/lib/categories';
import Autoplay from "embla-carousel-autoplay";

const FEATURED_CATEGORIES = CATEGORIES.slice(0, 4);

export function FeaturedSlider() {
  return (
    <Carousel
      className="w-full"
      opts={{
        align: 'start',
        loop: true,
      }}
      plugins={[
        Autoplay({
          delay: 4000,
        }),
      ]}
    >
      <CarouselContent className="-ml-4">
        {FEATURED_CATEGORIES.map((category) => (
          <CarouselItem key={category.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
            <Link href={category.href} className="group block">
              <div className="p-1">
                <Card className="overflow-hidden shadow-md transition-shadow duration-300 group-hover:shadow-xl">
                  <CardContent className="relative aspect-video p-0">
                    <Image
                      src={category.image.src}
                      alt={category.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={category.image.hint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-0 left-0 p-4">
                      <h3 className="font-headline text-lg font-bold text-white">
                        {category.name}
                      </h3>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </Link>
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="hidden sm:block">
        <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2" />
        <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2" />
      </div>
    </Carousel>
  );
}
