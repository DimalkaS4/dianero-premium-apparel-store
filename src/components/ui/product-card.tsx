import { Link } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { Product } from '@shared/types';
import { Button } from './button';
import { Plus } from 'lucide-react';
interface ProductCardProps {
  product: Product;
  className?: string;
}
export function ProductCard({ product, className }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };
  return (
    <div
      className={cn('group relative', className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="aspect-[3/4] w-full overflow-hidden rounded-md bg-secondary">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <motion.img
            src={product.images[0]}
            alt={product.name}
            className="h-full w-full object-cover object-center absolute inset-0 transition-opacity duration-300"
            animate={{ opacity: isHovered && product.images[1] ? 0 : 1 }}
          />
          {product.images[1] && (
            <motion.img
              src={product.images[1]}
              alt={`${product.name} (hover view)`}
              className="h-full w-full object-cover object-center absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.3 }}
            />
          )}
        </Link>
        <div className="absolute bottom-2 left-2 right-2 transition-opacity duration-300 opacity-0 group-hover:opacity-100">
            <Button className="w-full" variant="default">
                <Plus className="mr-2 h-4 w-4" /> Quick Add
            </Button>
        </div>
      </div>
      <div className="mt-4 flex justify-between">
        <div>
          <h3 className="text-sm text-foreground">
            <Link to={`/product/${product.id}`}>
              <span aria-hidden="true" className="absolute inset-0" />
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{product.category === 'men' ? "Men's" : "Women's"} T-Shirt</p>
        </div>
        <p className="text-sm font-medium text-foreground">{formatPrice(product.price)}</p>
      </div>
    </div>
  );
}