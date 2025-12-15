import { Cog, Disc3, Layers3, Nut, Paintbrush, Wrench, Cpu, CreditCard, LifeBuoy, Info } from 'lucide-react';
import type { Category } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { EngineIcon } from '@/components/icons/engine-icon';

const imageMap = Object.fromEntries(PlaceHolderImages.map(img => [img.id, { src: img.imageUrl, hint: img.imageHint }]));

export const CATEGORIES: Category[] = [
    { id: 'valve-seats', name: 'سیت', href: '/category/valve-seats', icon: Cog, image: imageMap['valve-seats'] },
    { id: 'valve-guides', name: 'گیت', href: '/category/valve-guides', icon: Cpu, image: imageMap['valve-guides'] },
    { id: 'shims', name: 'شیم', href: '/category/shims', icon: Disc3, image: imageMap['shims'] },
    { id: 'cylinder-heads', name: 'سرسیلندر', href: '/category/cylinder-heads', icon: Layers3, image: imageMap['cylinder-heads'] },
    { id: 'complete-engines', name: 'موتور کامل', href: '/category/complete-engines', icon: EngineIcon, image: imageMap['complete-engines'] },
    { id: 'tools', name: 'ابزارآلات', href: '/category/tools', icon: Wrench, image: imageMap['tools'] },
    { id: 'consumables', name: 'ابزار مصرفی', href: '/category/consumables', icon: Paintbrush, image: imageMap['consumables'] },
    { id: 'accessories', name: 'لوازم جانبی', href: '/category/accessories', icon: Nut, image: imageMap['accessories'] },
    { id: 'wallet', name: 'کیف پول', href: '/wallet', icon: CreditCard, image: imageMap['wallet'] },
    { id: 'support', name: 'پشتیبانی', href: '/support', icon: LifeBuoy, image: imageMap['support'] },
    { id: 'about-us', name: 'درباره ما', href: '/about', icon: Info, image: imageMap['about-us'] },
];
