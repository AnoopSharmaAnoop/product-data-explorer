import { Link } from 'react-router-dom';
import { ChevronRight, BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Category } from '@/data/mockData';

interface CategoryCardProps {
  category: Category;
  navigationSlug: string;
  className?: string;
}

export function CategoryCard({ category, navigationSlug, className }: CategoryCardProps) {
  return (
    <Link
      to={`/browse/${navigationSlug}/${category.slug}`}
      className={cn(
        "group flex items-center justify-between rounded-lg border border-border bg-card p-5 transition-all duration-300",
        "shadow-card hover:shadow-card-hover hover:border-primary/20",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className
      )}
    >
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary transition-colors group-hover:bg-primary/10">
          <BookOpen className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-primary" />
        </div>
        <div>
          <h3 className="font-heading text-base font-semibold text-foreground group-hover:text-primary transition-colors">
            {category.title}
          </h3>
          <p className="text-sm text-muted-foreground">
            {category.productCount.toLocaleString()} books
          </p>
        </div>
      </div>
      <ChevronRight className="h-5 w-5 text-muted-foreground transition-all group-hover:text-primary group-hover:translate-x-1" />
    </Link>
  );
}
