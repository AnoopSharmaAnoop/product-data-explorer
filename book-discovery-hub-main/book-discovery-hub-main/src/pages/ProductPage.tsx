import { useEffect, useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { ShoppingCart, Heart, Share2, RefreshCw, Check } from 'lucide-react';

import { Layout } from '@/components/layout/Layout';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { RatingStars } from '@/components/ui/RatingStars';
import { ProductReviews } from '@/components/product/ProductReviews';
import { RelatedProducts } from '@/components/product/RelatedProducts';

import {
  fetchProductById,
  fetchProductDetail,
  fetchReviewsByProduct,
  fetchRelatedProducts,
} from '@/services/api';

import type { Product, ProductDetail, Review } from '@/types/models';

import { useViewHistory } from '@/hooks/useViewHistory';
import { cn } from '@/lib/utils';

export default function ProductPage() {
  const { productId } = useParams<{ productId: string }>();
  const { addToHistory } = useViewHistory();

  const [product, setProduct] = useState<Product | null>(null);
  const [detail, setDetail] = useState<ProductDetail | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!productId) return;

    setLoading(true);

    Promise.all([
      fetchProductById(productId),
      fetchProductDetail(productId),
      fetchReviewsByProduct(productId),
      fetchRelatedProducts(productId),
    ]).then(([p, d, r, rel]) => {
      setProduct(p);
      setDetail(d);
      setReviews(r);
      setRelated(rel);
      setLoading(false);
    });
  }, [productId]);

  useEffect(() => {
    if (product) {
      addToHistory({
        path: `/products/${productId}`,
        title: product.title,
        type: 'product',
        imageUrl: product.imageUrl,
      });
    }
  }, [product, productId, addToHistory]);

  if (loading) {
    return (
      <Layout>
        <div className="container py-20 text-center text-muted-foreground">
          Loading product…
        </div>
      </Layout>
    );
  }

  if (!product) {
    return <Navigate to="/browse" replace />;
  }

  const conditionColors: Record<Product['condition'], string> = {
    New: 'bg-success/10 text-success border-success/20',
    'Like New': 'bg-info/10 text-info border-info/20',
    'Very Good': 'bg-primary/10 text-primary border-primary/20',
    Good: 'bg-warning/10 text-warning border-warning/20',
    Acceptable: 'bg-muted text-muted-foreground border-muted',
  };

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <Layout>
      <div className="container py-8">
        <Breadcrumbs
          items={[
            { label: 'Browse', href: '/browse' },
            { label: product.title },
          ]}
          className="mb-6"
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[3/4] overflow-hidden rounded-xl border bg-secondary">
              <img
                src={product.imageUrl}
                alt={product.title}
                className="h-full w-full object-cover"
              />
            </div>

            {discount && (
              <Badge className="absolute left-4 top-4 bg-accent text-accent-foreground">
                Save {discount}%
              </Badge>
            )}
          </div>

          {/* Info */}
          <div>
            <Badge
              variant="outline"
              className={cn('mb-4', conditionColors[product.condition])}
            >
              {product.condition} Condition
            </Badge>

            <h1 className="font-heading text-3xl font-bold">{product.title}</h1>
            <p className="mt-2 text-lg text-muted-foreground">
              by {product.author}
            </p>

            {detail && (
              <div className="mt-4">
                <RatingStars
                  rating={detail.ratingsAvg}
                  reviewCount={detail.reviewsCount}
                  size="lg"
                />
              </div>
            )}

            <div className="mt-6 flex items-baseline gap-3">
              <span className="text-4xl font-bold">
                £{product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-xl text-muted-foreground line-through">
                  £{product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            <div className="mt-4 flex items-center gap-2">
              {product.inStock ? (
                <>
                  <Check className="h-5 w-5 text-success" />
                  <span className="text-success font-medium">In Stock</span>
                </>
              ) : (
                <span className="text-destructive font-medium">
                  Out of Stock
                </span>
              )}
            </div>

            <div className="mt-8 flex gap-3">
              <Button size="lg" disabled={!product.inStock}>
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart
              </Button>
              <Button size="lg" variant="outline">
                <Heart className="mr-2 h-5 w-5" />
                Wishlist
              </Button>
              <Button variant="ghost" size="icon">
                <Share2 className="h-5 w-5" />
              </Button>
            </div>

            <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
              <RefreshCw className="h-4 w-4" />
              <span>Data fetched from backend</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-12">
          <Tabs defaultValue="description">
            <TabsList>
              <TabsTrigger value="description">Description</TabsTrigger>
              <TabsTrigger value="specs">Specifications</TabsTrigger>
              <TabsTrigger value="reviews">
                Reviews ({reviews.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="description">
              <p>{detail?.description}</p>
            </TabsContent>

            <TabsContent value="specs">
              {detail?.specs &&
                Object.entries(detail.specs).map(
                  ([key, value]) =>
                    value && (
                      <div key={key} className="flex justify-between border-b">
                        <span>{key}</span>
                        <span>{value}</span>
                      </div>
                    ),
                )}
            </TabsContent>

            <TabsContent value="reviews">
              <ProductReviews reviews={reviews} />
            </TabsContent>
          </Tabs>
        </div>

        <div className="mt-16">
          <RelatedProducts products={related} />
        </div>
      </div>
    </Layout>
  );
}
