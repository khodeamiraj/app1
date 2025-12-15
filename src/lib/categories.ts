import { Cog, Disc3, Layers3, Nut, Paintbrush, Wrench, Cpu } from 'lucide-react';
import type { Category } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { EngineIcon } from '@/components/icons/engine-icon';

const imageMap = Object.fromEntries(PlaceHolderImages.map(img => [img.id, { src: img.imageUrl, hint: img.imageHint }]));

export const CATEGORIES: Category[] = [
  {
    id: 'valve-guides',
    name: 'Valve Guides',
    href: '/category/valve-guides',
    icon: Cog,
    image: imageMap['valve-guides'],
  },
  {
    id: 'valve-seats',
    name: 'Valve Seats',
    href: '/category/valve-seats',
    icon: Disc3,
    image: imageMap['valve-seats'],
  },
  {
    id: 'shims',
    name: 'Shims',
    href: '/category/shims',
    icon: Layers3,
    image: imageMap['shims'],
  },
  {
    id: 'cylinder-heads',
    name: 'Cylinder Heads',
    href: '/category/cylinder-heads',
    icon: Cpu,
    image: imageMap['cylinder-heads'],
  },
  {
    id: 'complete-engines',
    name: 'Complete Engines',
    href: '/category/complete-engines',
    icon: EngineIcon,
    image: imageMap['complete-engines'],
  },
  {
    id: 'tools',
    name: 'Tools',
    href: '/category/tools',
    icon: Wrench,
    image: imageMap['tools'],
  },
  {
    id: 'consumables',
    name: 'Consumables',
    href: '/category/consumables',
    icon: Paintbrush,
    image: imageMap['consumables'],
  },
  {
    id: 'valve-retainers',
    name: 'Valve Retainers',
    href: '/category/valve-retainers',
    icon: Nut,
    image: imageMap['valve-retainers'],
  },
];
