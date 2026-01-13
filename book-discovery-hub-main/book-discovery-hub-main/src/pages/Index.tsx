import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Package, Shield, Zap } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';
import { NavigationCard } from '@/components/ui/NavigationCard';
import { ProductCard } from '@/components/ui/ProductCard';

import {
  fetchNavigations,
  fetchProductsByCategory,
} from '@/services/api';

import type { Navigation, Product } from '@/types/models';
import { useViewHistory } from '@/hooks/useViewHistory';

const Index = () => {
  const { addToHistory } = useViewHistory();

  const [navigations, setNavigations] = useState<Navigation[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    Promise.all([
      fetchNavigations(),
      // using a default category for featured books
      fetchProductsByCategory('c1'),
    ]).then(([navs, products]) => {
      setNavigations(navs);
      setFeaturedProducts(products.slice(0, 4));
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    addToHistory({
      path: '/',
      title: 'Home',
      type: 'navigation',
    });
  }, [addToHistory]);

  if (loading) {
    return (
      <Layout>
        <div className="container py-24 text-center text-muted-foreground">
          Loading…
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-secondary/50 to-background">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(var(--primary)/0.05),transparent_50%)]" />
        <div className="container relative py-20 md:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              <BookOpen className="h-4 w-4" />
              Product Data Explorer
            </span>

            <h1 className="mt-6 font-heading text-4xl font-bold sm:text-5xl md:text-6xl">
              Discover Your Next
              <span className="block text-primary">Favorite Book</span>
            </h1>

            <p className="mt-6 text-lg text-muted-foreground md:text-xl">
              Browse through thousands of titles across all genres. From bestselling thrillers to timeless classics.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row justify-center">
              <Button asChild size="lg" className="gap-2 px-8">
                <Link to="/browse">
                  Start Browsing
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-y bg-secondary/30 py-12">
        <div className="container grid gap-8 md:grid-cols-3">
          {[
            { icon: Package, title: 'Vast Collection', desc: 'Thousands of pre-loved books' },
            { icon: Shield, title: 'Quality Assured', desc: 'Every book carefully graded' },
            { icon: Zap, title: 'Real-time Data', desc: 'Live pricing & availability' },
          ].map((f) => (
            <div key={f.title} className="flex gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <f.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Navigation Categories */}
      <section className="py-16">
        <div className="container">
          <h2 className="mb-10 text-center font-heading text-3xl font-bold">
            Browse by Category
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {navigations.map((nav) => (
              <NavigationCard key={nav.id} navigation={nav} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-secondary/30 py-16">
        <div className="container">
          <h2 className="mb-10 font-heading text-3xl font-bold">
            Featured Books
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
