import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

interface SkeletonCardProps {
  variant?: 'product' | 'category' | 'navigation';
  className?: string;
}

export function SkeletonCard({ variant = 'product', className }: SkeletonCardProps) {
  if (variant === 'navigation') {
    return (
      <div className={cn("rounded-xl border border-border bg-card p-6", className)}>
        <Skeleton className="mb-4 h-14 w-14 rounded-xl" />
        <Skeleton className="mb-2 h-6 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="mt-1 h-4 w-2/3" />
      </div>
    );
  }

  if (variant === 'category') {
    return (
      <div className={cn("flex items-center gap-4 rounded-lg border border-border bg-card p-5", className)}>
        <Skeleton className="h-12 w-12 rounded-lg" />
        <div className="flex-1">
          <Skeleton className="mb-2 h-5 w-2/3" />
          <Skeleton className="h-4 w-1/3" />
        </div>
      </div>
    );
  }

  return (
    <div className={cn("rounded-lg border border-border bg-card p-4", className)}>
      <Skeleton className="mb-4 aspect-[3/4] w-full rounded-md" />
      <Skeleton className="mb-2 h-5 w-full" />
      <Skeleton className="mb-2 h-4 w-2/3" />
      <Skeleton className="mb-2 h-5 w-1/4" />
      <Skeleton className="h-6 w-1/3" />
    </div>
  );
}
