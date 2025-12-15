import type { LucideIcon } from 'lucide-react';

export type Category = {
  id: string;
  name: string;
  href: string;
  icon: LucideIcon | React.FC<React.SVGProps<SVGSVGElement>>;
  image: {
    src: string;
    hint: string;
  };
};
