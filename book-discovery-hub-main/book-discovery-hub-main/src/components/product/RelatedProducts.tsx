import { ProductCard } from '@/components/ui/ProductCard';
import type { Product } from '@/types/models';

interface RelatedProductsProps {
  products: Product[];
  title?: string;
}

export function RelatedProducts({
  products,
  title = 'You May Also Like',
}: RelatedProductsProps) {
  if (products.length === 0) return null;

  return (
    <section>
      <h2 className="mb-6 font-heading text-2xl font-semibold text-foreground">
        {title}
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product, index) => (
          <div
            key={product.id}
            className="animate-fade-in-up"
            style={{
              animationDelay: `${index * 0.1}s`,
              opacity: 0,
              animationFillMode: 'forwards',
            }}
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}
