import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { Product } from '@/data/mockData';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const discount = product.originalPrice 
    ? Math.round((1 - product.price / product.originalPrice) * 100) 
    : null;

  const conditionColors: Record<Product['condition'], string> = {
    'New': 'bg-success/10 text-success border-success/20',
    'Like New': 'bg-info/10 text-info border-info/20',
    'Very Good': 'bg-primary/10 text-primary border-primary/20',
    'Good': 'bg-warning/10 text-warning border-warning/20',
    'Acceptable': 'bg-muted text-muted-foreground border-muted',
  };

  return (
    <Link
      to={`/products/${product.id}`}
      className={cn(
        "group block rounded-lg border border-border bg-card p-4 transition-all duration-300",
        "shadow-card hover:shadow-card-hover hover:border-primary/20",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className
      )}
    >
      {/* Image */}
      <div className="relative mb-4 aspect-[3/4] overflow-hidden rounded-md bg-secondary">
        <img
          src={product.imageUrl}
          alt={product.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        
        {/* Discount Badge */}
        {discount && discount > 0 && (
          <Badge 
            className="absolute left-2 top-2 bg-accent text-accent-foreground border-0 font-semibold"
          >
            -{discount}%
          </Badge>
        )}
      </div>

      {/* Content */}
      <div className="space-y-2">
        <h3 className="font-heading text-base font-semibold leading-tight text-foreground line-clamp-2 group-hover:text-primary transition-colors">
          {product.title}
        </h3>
        
        <p className="text-sm text-muted-foreground line-clamp-1">
          {product.author}
        </p>

        {/* Condition Badge */}
        <Badge 
          variant="outline" 
          className={cn("text-xs font-medium", conditionColors[product.condition])}
        >
          {product.condition}
        </Badge>

        {/* Price */}
        <div className="flex items-baseline gap-2 pt-1">
          <span className="text-lg font-bold text-foreground">
            £{product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              £{product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Stock Status */}
        <p className={cn(
          "text-xs font-medium",
          product.inStock ? "text-success" : "text-destructive"
        )}>
          {product.inStock ? 'In Stock' : 'Out of Stock'}
        </p>
      </div>
    </Link>
  );
}
