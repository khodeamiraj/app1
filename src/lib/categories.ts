import { Cog, Disc3, Layers3, Nut, Paintbrush, Wrench, Cpu, ShoppingBag, Briefcase, PenSquare, CreditCard, Heart, Car, Shield, Gem, Ellipsis, HelpingHand, Smartphone, FileText, Wifi, Home } from 'lucide-react';
import type { Category } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { EngineIcon } from '@/components/icons/engine-icon';

const imageMap = Object.fromEntries(PlaceHolderImages.map(img => [img.id, { src: img.imageUrl, hint: img.imageHint }]));

export const CATEGORIES: Category[] = [
    { id: 'store', name: 'فروشگاه', href: '#', icon: ShoppingBag, image: { src: '', hint: '' } },
    { id: 'tourism', name: 'خدمات گردشگری', href: '#', icon: Briefcase, image: { src: '', hint: '' } },
    { id: 'sayadi-check', name: 'چک صیادی', href: '#', icon: PenSquare, image: { src: '', hint: '' } },
    { id: 'card-balance', name: 'موجودی کارت', href: '#', icon: CreditCard, image: { src: '', hint: '' } },
    { id: 'charity', name: 'نیکوکاری', href: '#', icon: Heart, image: { src: '', hint: '' } },
    { id: 'car-services', name: 'خدمات خودرو', href: '#', icon: Car, image: { src: '', hint: '' } },
    { id: 'investment', name: 'سرمایه گذاری', href: '#', icon: Gem, image: { src: '', hint: '' } },
    { id: 'insurance', name: 'بیمه', href: '#', icon: Shield, image: { src: '', hint: '' } },
    { id: 'all-services', name: 'همه خدمات', href: '#', icon: Ellipsis, image: { src: '', hint: '' } },
    { id: 'mehr-e-sorkh', name: 'مهر سرخ', href: '#', icon: HelpingHand, image: { src: '', hint: '' } },
    { id: 'mobile-store', name: 'فروشگاه موبایل ایرانسل', href: '#', icon: Smartphone, image: { src: '', hint: '' } },
    { id: 'citizen-services', name: 'پیشخوان شهروندی', href: '#', icon: FileText, image: { src: '', hint: '' } },
];
