'use client';
import React from 'react';
import Link from 'next/link';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import Autoplay from "embla-carousel-autoplay";
import { CATEGORIES } from '@/lib/categories';
import { Card, CardContent } from '../ui/card';
import Image from 'next/image';

export function FeaturedSlider() {
    const plugin = React.useRef(
        Autoplay({ delay: 3000, stopOnInteraction: true })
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
      <CarouselContent className="-ml-4">
        {CATEGORIES.map((category, index) => (
          <CarouselItem key={index} className="pl-4">
            <Link href={category.href} className="group block">
              <Card className="overflow-hidden rounded-lg shadow-lg border-2 border-primary/20">
                <CardContent className="relative aspect-[2/1] p-0">
                  <Image
                    src={category.image.src}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={category.image.hint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-0 right-0 p-4">
                    <h3 className="font-headline text-lg font-bold text-white">
                      {category.name}
                    </h3>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}
