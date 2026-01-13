import { Layout } from '@/components/layout/Layout';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Badge } from '@/components/ui/badge';
import { 
  BookOpen, 
  Database, 
  Server, 
  Code2, 
  Globe, 
  Shield, 
  Zap,
  Github,
  ExternalLink
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function About() {
  const techStack = [
    { name: 'React', category: 'Frontend', icon: Code2 },
    { name: 'TypeScript', category: 'Language', icon: Code2 },
    { name: 'Tailwind CSS', category: 'Styling', icon: Code2 },
    { name: 'React Router', category: 'Routing', icon: Globe },
    { name: 'NestJS', category: 'Backend (to connect)', icon: Server },
    { name: 'PostgreSQL', category: 'Database (to connect)', icon: Database },
    { name: 'Crawlee + Playwright', category: 'Scraping (to connect)', icon: Globe },
  ];

  const features = [
    {
      title: 'Navigation Headings',
      description: 'Browse from high-level categories like Books, Fiction, Non-Fiction, and more.',
      status: 'complete',
    },
    {
      title: 'Category Drilldown',
      description: 'Navigate through nested categories and subcategories with breadcrumb navigation.',
      status: 'complete',
    },
    {
      title: 'Product Grid',
      description: 'View products with sorting and pagination support.',
      status: 'complete',
    },
    {
      title: 'Product Detail Pages',
      description: 'Full product information with reviews, ratings, and specifications.',
      status: 'complete',
    },
    {
      title: 'View History',
      description: 'Persistent browsing history stored client-side.',
      status: 'complete',
    },
    {
      title: 'Backend Integration',
      description: 'RESTful API endpoints ready to connect to NestJS backend.',
      status: 'pending',
    },
    {
      title: 'Real-time Scraping',
      description: 'On-demand scraping with Crawlee + Playwright.',
      status: 'pending',
    },
  ];

  return (
    <Layout>
      <div className="container py-8">
        <Breadcrumbs items={[{ label: 'About' }]} className="mb-6" />

        {/* Hero */}
        <div className="mb-12 text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-primary">
            <BookOpen className="h-10 w-10 text-primary-foreground" />
          </div>
          <h1 className="font-heading text-4xl font-bold text-foreground md:text-5xl">
            Product Data Explorer
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            A production-ready product exploration platform that lets users navigate from 
            high-level headings → categories → products → product detail pages.
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <Button asChild className="gap-2">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4" />
                View on GitHub
              </a>
            </Button>
            <Button asChild variant="outline" className="gap-2">
              <a href="https://worldofbooks.com" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4" />
                World of Books
              </a>
            </Button>
          </div>
        </div>

        {/* Architecture Overview */}
        <section className="mb-16">
          <h2 className="mb-6 font-heading text-2xl font-bold text-foreground">
            Architecture Overview
          </h2>
          <div className="rounded-xl border border-border bg-card p-6">
            <div className="grid gap-6 md:grid-cols-3">
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                  <Code2 className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-heading text-lg font-semibold">Frontend</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  React + TypeScript + Tailwind CSS with React Router for navigation
                </p>
                <Badge className="mt-3 bg-success/10 text-success border-0">Ready</Badge>
              </div>
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                  <Server className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-heading text-lg font-semibold">Backend</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  NestJS with PostgreSQL database and RESTful API endpoints
                </p>
                <Badge className="mt-3" variant="outline">To Connect</Badge>
              </div>
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                  <Globe className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-heading text-lg font-semibold">Scraping</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Crawlee + Playwright for on-demand World of Books scraping
                </p>
                <Badge className="mt-3" variant="outline">To Connect</Badge>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="mb-16">
          <h2 className="mb-6 font-heading text-2xl font-bold text-foreground">
            Features
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((feature, index) => (
              <div 
                key={feature.title}
                className="rounded-lg border border-border bg-card p-5 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.05}s`, opacity: 0, animationFillMode: 'forwards' }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-heading text-base font-semibold text-foreground">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                  <Badge 
                    className={
                      feature.status === 'complete' 
                        ? 'bg-success/10 text-success border-0 shrink-0' 
                        : 'shrink-0'
                    }
                    variant={feature.status === 'complete' ? 'default' : 'outline'}
                  >
                    {feature.status === 'complete' ? '✓ Complete' : 'Pending'}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section className="mb-16">
          <h2 className="mb-6 font-heading text-2xl font-bold text-foreground">
            Technology Stack
          </h2>
          <div className="flex flex-wrap gap-3">
            {techStack.map(tech => (
              <div 
                key={tech.name}
                className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2"
              >
                <tech.icon className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium text-foreground">{tech.name}</span>
                <span className="text-xs text-muted-foreground">({tech.category})</span>
              </div>
            ))}
          </div>
        </section>

        {/* API Endpoints */}
        <section className="mb-16">
          <h2 className="mb-6 font-heading text-2xl font-bold text-foreground">
            Expected API Endpoints
          </h2>
          <div className="overflow-hidden rounded-lg border border-border">
            <table className="w-full">
              <thead className="bg-secondary">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Method</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Endpoint</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {[
                  { method: 'GET', endpoint: '/api/navigations', desc: 'List all navigation headings' },
                  { method: 'GET', endpoint: '/api/categories/:navId', desc: 'List categories for a navigation' },
                  { method: 'GET', endpoint: '/api/products', desc: 'List products with pagination & filters' },
                  { method: 'GET', endpoint: '/api/products/:id', desc: 'Get product details with reviews' },
                  { method: 'POST', endpoint: '/api/scrape', desc: 'Trigger on-demand scrape' },
                  { method: 'GET', endpoint: '/api/history', desc: 'Get user browsing history' },
                ].map(row => (
                  <tr key={row.endpoint} className="bg-card">
                    <td className="px-4 py-3">
                      <Badge variant="outline" className="font-mono text-xs">
                        {row.method}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 font-mono text-sm text-foreground">{row.endpoint}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{row.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Non-functional Requirements */}
        <section>
          <h2 className="mb-6 font-heading text-2xl font-bold text-foreground">
            Non-functional Requirements
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Shield, title: 'Security', desc: 'Input sanitization, secure env vars, CORS, rate limiting' },
              { icon: Zap, title: 'Performance', desc: 'Caching layer with explicit expiry, avoid re-scraping' },
              { icon: Globe, title: 'Accessibility', desc: 'Semantic HTML, keyboard nav, alt attributes, contrast' },
            ].map(item => (
              <div 
                key={item.title}
                className="rounded-lg border border-border bg-card p-5"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-heading text-base font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}
