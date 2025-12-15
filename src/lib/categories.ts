import { Cog, Disc3, Layers3, Nut, Paintbrush, Wrench, Cpu } from 'lucide-react';
import type { Category } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { EngineIcon } from '@/components/icons/engine-icon';

const imageMap = Object.fromEntries(PlaceHolderImages.map(img => [img.id, { src: img.imageUrl, hint: img.imageHint }]));

export const CATEGORIES: Category[] = [
  {
    id: 'valve-guides',
    name: 'گاید سوپاپ',
    href: '/category/valve-guides',
    icon: Cog,
    image: imageMap['valve-guides'],
  },
  {
    id: 'valve-seats',
    name: 'سیت سوپاپ',
    href: '/category/valve-seats',
    icon: Disc3,
    image: imageMap['valve-seats'],
  },
  {
    id: 'shims',
    name: 'شیم',
    href: '/category/shims',
    icon: Layers3,
    image: imageMap['shims'],
  },
  {
    id: 'cylinder-heads',
    name: 'سرسیلندر',
    href: '/category/cylinder-heads',
    icon: Cpu,
    image: imageMap['cylinder-heads'],
  },
  {
    id: 'complete-engines',
    name: 'موتور کامل',
    href: '/category/complete-engines',
    icon: EngineIcon,
    image: imageMap['complete-engines'],
  },
  {
    id: 'tools',
    name: 'ابزارآلات',
    href: '/category/tools',
    icon: Wrench,
    image: imageMap['tools'],
  },
  {
    id: 'consumables',
    name: 'مواد مصرفی',
    href: '/category/consumables',
    icon: Paintbrush,
    image: imageMap['consumables'],
  },
  {
    id: 'valve-retainers',
    name: 'نگهدارنده سوپاپ',
    href: '/category/valve-retainers',
    icon: Nut,
    image: imageMap['valve-retainers'],
  },
];
