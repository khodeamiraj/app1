import { cn } from "@/lib/utils";

export function PageLayout({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background">
      <div className={cn("mx-auto flex h-full w-full max-w-lg flex-col", className)}>
        {children}
      </div>
    </div>
  );
}
