import { useEffect, useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';

import { Layout } from '@/components/layout/Layout';
import { CategoryCard } from '@/components/ui/CategoryCard';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';

import {
  fetchNavigationBySlug,
  fetchCategoriesByNavigation,
} from '@/services/api';

import type { Navigation, Category } from '@/types/models';
import { useViewHistory } from '@/hooks/useViewHistory';

export default function NavigationPage() {
  const { navigationSlug } = useParams<{ navigationSlug: string }>();
  const { addToHistory } = useViewHistory();

  const [navigation, setNavigation] = useState<Navigation | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!navigationSlug) return;

    setLoading(true);

    fetchNavigationBySlug(navigationSlug).then((nav) => {
      if (!nav) {
        setNavigation(null);
        setLoading(false);
        return;
      }

      setNavigation(nav);

      fetchCategoriesByNavigation(nav.id).then((cats) => {
        setCategories(cats);
        setLoading(false);
      });
    });
  }, [navigationSlug]);

  useEffect(() => {
    if (navigation) {
      addToHistory({
        path: `/browse/${navigationSlug}`,
        title: navigation.title,
        type: 'navigation',
      });
    }
  }, [navigation, navigationSlug, addToHistory]);

  if (loading) {
    return (
      <Layout>
        <div className="container py-20 text-center text-muted-foreground">
          Loading…
        </div>
      </Layout>
    );
  }

  if (!navigation) {
    return <Navigate to="/browse" replace />;
  }

  return (
    <Layout>
      <div className="container py-8">
        <Breadcrumbs
          items={[
            { label: 'Browse', href: '/browse' },
            { label: navigation.title },
          ]}
          className="mb-6"
        />

        <div className="mb-8">
          <h1 className="font-heading text-3xl font-bold md:text-4xl">
            {navigation.title}
          </h1>
          <p className="mt-2 text-muted-foreground">
            {navigation.description}
          </p>
        </div>

        {categories.length > 0 ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, index) => (
              <div
                key={category.id}
                className="animate-fade-in-up"
                style={{
                  animationDelay: `${index * 0.05}s`,
                  opacity: 0,
                  animationFillMode: 'forwards',
                }}
              >
                <CategoryCard
                  category={category}
                  navigationSlug={navigation.slug}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-lg border bg-card p-12 text-center">
            <p className="text-muted-foreground">
              No categories found in this section.
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
}
