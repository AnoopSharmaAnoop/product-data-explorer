import { useEffect, useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { NavigationCard } from '@/components/ui/NavigationCard';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';

import { fetchNavigations } from '@/services/api';
import type { Navigation } from '@/types/models';

import { useViewHistory } from '@/hooks/useViewHistory';

export default function Browse() {
  const { addToHistory } = useViewHistory();

  const [navigations, setNavigations] = useState<Navigation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    fetchNavigations().then((data) => {
      setNavigations(data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    addToHistory({
      path: '/browse',
      title: 'Browse All',
      type: 'navigation',
    });
  }, [addToHistory]);

  if (loading) {
    return (
      <Layout>
        <div className="container py-20 text-center text-muted-foreground">
          Loading…
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container py-8">
        <Breadcrumbs items={[{ label: 'Browse' }]} className="mb-6" />

        <div className="mb-8">
          <h1 className="font-heading text-3xl font-bold md:text-4xl">
            Browse All Categories
          </h1>
          <p className="mt-2 text-muted-foreground">
            Select a category to explore our collection
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {navigations.map((nav, index) => (
            <div
              key={nav.id}
              className="animate-fade-in-up"
              style={{
                animationDelay: `${index * 0.05}s`,
                opacity: 0,
                animationFillMode: 'forwards',
              }}
            >
              <NavigationCard navigation={nav} />
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
