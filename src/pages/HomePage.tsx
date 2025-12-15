import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/ui/product-card';
import { ShieldCheck, Package, Leaf } from 'lucide-react';
import { useProducts } from '@/lib/queries';
import { Skeleton } from '@/components/ui/skeleton';
const TrendingProductsSkeleton = () => (
  <div className="mt-12 grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
    {Array.from({ length: 4 }).map((_, i) => (
      <div key={i} className="group relative">
        <Skeleton className="aspect-[3/4] w-full rounded-md" />
        <div className="mt-4 flex justify-between">
          <div>
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="mt-1 h-4 w-1/2" />
          </div>
          <Skeleton className="h-4 w-1/4" />
        </div>
      </div>
    ))}
  </div>
);
export function HomePage() {
  const { data: productsData, isLoading } = useProducts();
  const trendingProducts = productsData?.items.slice(0, 4) ?? [];
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[60vh] md:h-[80vh] bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop')" }}>
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4 animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-balance">
              Define Your Style
            </h1>
            <p className="mt-4 max-w-xl text-lg text-white/90 text-balance">
              Discover premium t-shirts crafted with exceptional quality and modern design.
            </p>
            <div className="mt-8 flex gap-4">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Link to="/women">Shop Women</Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link to="/men">Shop Men</Link>
              </Button>
            </div>
          </div>
        </section>
        {/* Trending Now Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Trending Now</h2>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                Explore our most popular styles, loved by our community.
              </p>
            </div>
            {isLoading ? (
              <TrendingProductsSkeleton />
            ) : (
              <div className="mt-12 grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
                {trendingProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </section>
        {/* Why Choose Us Section */}
        <section className="py-16 md:py-24 bg-secondary text-secondary-foreground">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Why Choose DianEro?</h2>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                We believe in quality, sustainability, and timeless design.
              </p>
            </div>
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary text-primary-foreground">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-xl font-semibold">Premium Quality</h3>
                <p className="mt-2 text-muted-foreground">
                  Crafted from the finest materials for a soft feel and lasting durability.
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary text-primary-foreground">
                  <Leaf className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-xl font-semibold">Sustainable Practices</h3>
                <p className="mt-2 text-muted-foreground">
                  Ethically sourced and produced with the environment in mind.
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary text-primary-foreground">
                  <Package className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-xl font-semibold">Free & Easy Returns</h3>
                <p className="mt-2 text-muted-foreground">
                  Not a perfect fit? No problem. We offer hassle-free returns.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}