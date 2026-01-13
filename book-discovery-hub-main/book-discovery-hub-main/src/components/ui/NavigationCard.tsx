import { Link } from 'react-router-dom';
import { ChevronRight, BookOpen, Baby, Feather, GraduationCap, BookMarked, Gem, LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Navigation } from '@/data/mockData';

const iconMap: Record<string, LucideIcon> = {
  BookOpen,
  Baby,
  Feather,
  GraduationCap,
  BookMarked,
  Gem,
};

interface NavigationCardProps {
  navigation: Navigation;
  className?: string;
}

export function NavigationCard({ navigation, className }: NavigationCardProps) {
  const Icon = iconMap[navigation.icon] || BookOpen;

  return (
    <Link
      to={`/browse/${navigation.slug}`}
      className={cn(
        "group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-all duration-300",
        "shadow-card hover:shadow-card-hover hover:border-primary/20",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className
      )}
    >
      {/* Background decoration */}
      <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-secondary/50 transition-transform duration-300 group-hover:scale-150" />
      
      <div className="relative">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary">
          <Icon className="h-7 w-7 text-primary transition-colors group-hover:text-primary-foreground" />
        </div>

        <h3 className="mb-2 font-heading text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
          {navigation.title}
        </h3>
        
        <p className="text-sm text-muted-foreground line-clamp-2">
          {navigation.description}
        </p>

        <div className="mt-4 flex items-center text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
          Explore
          <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
