import { useEffect, useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, SlidersHorizontal } from 'lucide-react';

import { Layout } from '@/components/layout/Layout';
import { ProductCard } from '@/components/ui/ProductCard';
import { CategoryCard } from '@/components/ui/CategoryCard';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import {
  fetchCategoryBySlug,
  fetchCategoriesByNavigation,
  fetchProductsByCategory,
} from '@/services/api';

import type { Category, Product } from '@/types/models';
import { useViewHistory } from '@/hooks/useViewHistory';

const ITEMS_PER_PAGE = 8;

export default function CategoryPage() {
  const { navigationSlug, categorySlug } = useParams<{
    navigationSlug: string;
    categorySlug: string;
  }>();

  const { addToHistory } = useViewHistory();

  const [category, setCategory] = useState<Category | null>(null);
  const [subcategories, setSubcategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('default');
  const [loading, setLoading] = useState(true);

  /* ---------------- Fetch data ---------------- */
  useEffect(() => {
    if (!categorySlug) return;

    setLoading(true);

    fetchCategoryBySlug(categorySlug).then((cat) => {
      if (!cat) {
        setCategory(null);
        setLoading(false);
        return;
      }

      setCategory(cat);

      Promise.all([
        fetchCategoriesByNavigation(cat.navigationId),
        fetchProductsByCategory(cat.id),
      ]).then(([allCategories, prods]) => {
        setSubcategories(allCategories.filter(c => c.parentId === cat.id));
        setProducts(prods);
        setLoading(false);
      });
    });
  }, [categorySlug]);

  /* ---------------- History ---------------- */
  useEffect(() => {
    if (category && navigationSlug) {
      addToHistory({
        path: `/browse/${navigationSlug}/${categorySlug}`,
        title: category.title,
        type: 'category',
      });
    }
  }, [category, navigationSlug, categorySlug, addToHistory]);

  /* ---------------- Sorting ---------------- */
  const sortedProducts = [...products].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'title':
        return a.title.localeCompare(b.title);
      default:
        return 0;
    }
  });

  /* ---------------- Pagination ---------------- */
  const totalPages = Math.ceil(sortedProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = sortedProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [sortBy, categorySlug]);

  /* ---------------- Guards ---------------- */
  if (loading) {
    return (
      <Layout>
        <div className="container py-20 text-center text-muted-foreground">
          Loading category…
        </div>
      </Layout>
    );
  }

  if (!category) {
    return <Navigate to="/browse" replace />;
  }

  /* ---------------- UI ---------------- */
  return (
    <Layout>
      <div className="container py-8">
        <Breadcrumbs
          items={[
            { label: 'Browse', href: '/browse' },
            { label: category.title },
          ]}
          className="mb-6"
        />

        <div className="mb-8">
          <h1 className="font-heading text-3xl font-bold md:text-4xl">
            {category.title}
          </h1>
          <p className="mt-2 text-muted-foreground">
            {products.length.toLocaleString()} books available
          </p>
        </div>

        {/* Subcategories */}
        {subcategories.length > 0 && (
          <div className="mb-8">
            <h2 className="mb-4 font-heading text-xl font-semibold">
              Subcategories
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {subcategories.map((sub) => (
                <CategoryCard
                  key={sub.id}
                  category={sub}
                  navigationSlug={navigationSlug}
                />
              ))}
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {paginatedProducts.length} of {sortedProducts.length} products
          </p>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[180px]">
              <SlidersHorizontal className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="default">Default</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="title">Title: A–Z</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Products */}
        {paginatedProducts.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {paginatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border bg-card p-12 text-center">
            <p className="text-muted-foreground">
              No products found in this category.
            </p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-8 flex justify-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <Button
                key={page}
                variant={page === currentPage ? 'default' : 'outline'}
                size="icon"
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </Button>
            ))}

            <Button
              variant="outline"
              size="icon"
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </Layout>
  );
}
