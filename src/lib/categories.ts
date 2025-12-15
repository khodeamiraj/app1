import { Cog, Disc3, Layers3, Nut, Paintbrush, Wrench, Cpu } from 'lucide-react';
import type { Category } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { EngineIcon } from '@/components/icons/engine-icon';

const imageMap = Object.fromEntries(PlaceHolderImages.map(img => [img.id, { src: img.imageUrl, hint: img.imageHint }]));

export const CATEGORIES: Category[] = [
    { id: 'engine-parts', name: 'قطعات موتور', href: '/category/engine-parts', icon: EngineIcon, image: imageMap['complete-engines'] },
    { id: 'brake-system', name: 'سیستم ترمز', href: '/category/brake-system', icon: Disc3, image: imageMap['shims'] },
    { id: 'suspension', name: 'سیستم تعلیق', href: '/category/suspension', icon: Cog, image: imageMap['valve-seats'] },
    { id: 'body-parts', name: 'قطعات بدنه', href: '/category/body-parts', icon: Layers3, image: imageMap['cylinder-heads'] },
    { id: 'electrical', name: 'قطعات برقی', href: '/category/electrical', icon: Cpu, image: imageMap['valve-guides'] },
    { id: 'tools', name: 'ابزارآلات', href: '/category/tools', icon: Wrench, image: imageMap['tools'] },
    { id: 'consumables', name: 'مواد مصرفی', href: '/category/consumables', icon: Paintbrush, image: imageMap['consumables'] },
    { id: 'accessories', name: 'لوازم جانبی', href: '/category/accessories', icon: Nut, image: imageMap['valve-retainers'] },
];
