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
        align: 'start',
        slidesPerView: 'auto',
      }}
    >
      <CarouselContent className="-ml-2">
        {CATEGORIES.map((category, index) => (
          <CarouselItem key={index} className="pl-2 basis-1/4">
             <Link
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
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}
