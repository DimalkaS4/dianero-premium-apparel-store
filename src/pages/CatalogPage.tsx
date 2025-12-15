import { ProductCard } from '@/components/ui/product-card';
import { PRODUCTS } from '@shared/mock-data';
import type { ProductCategory } from '@shared/types';
interface CatalogPageProps {
  category: ProductCategory;
}
export function CatalogPage({ category }: CatalogPageProps) {
  const products = PRODUCTS.filter((p) => p.category === category);
  const title = category === 'men' ? "Men's Collection" : "Women's Collection";
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-8 md:py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">{title}</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Discover our latest selection of premium t-shirts, designed for comfort and style.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}