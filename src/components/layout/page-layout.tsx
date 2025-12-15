import { cn } from "@/lib/utils";

export function PageLayout({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <div className={cn("relative flex min-h-screen w-full flex-col bg-background", className)}>
        {children}
    </div>
  );
}
