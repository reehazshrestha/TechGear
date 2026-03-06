'use client';

import { useCartStore, Product } from '@/store/cart-store';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ShoppingCart, Star, Minus, Plus, Heart, Share2, Check, Truck, Shield } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { useState } from 'react';

interface ProductDetailModalProps {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProductDetailModal({ product, open, onOpenChange }: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const addToCart = useCartStore((state) => state.addToCart);

  if (!product) return null;

  const handleAddToCart = () => {
    addToCart(product.id, quantity);
    setQuantity(1);
    onOpenChange(false);
  };

  const specs = product.specs ? JSON.parse(product.specs) : {};
  const discount = product.originalPrice && product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[95vw] max-w-4xl p-0 overflow-hidden max-h-[90vh] flex flex-col">
        <div className="overflow-y-auto flex-1 p-4 sm:p-6">
        <DialogHeader>
          <DialogTitle className="text-lg sm:text-xl font-bold pr-8">
            {product.name}
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mt-2">
          {/* Image */}
          <div className="relative">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 sm:h-72 object-cover rounded-xl"
            />
            {product.featured && (
              <Badge className="absolute top-2 left-2 bg-primary text-primary-foreground">Featured</Badge>
            )}
            {discount > 0 && (
              <Badge variant="destructive" className="absolute top-2 right-2">-{discount}%</Badge>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col gap-3">
            {/* Category + Rating */}
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="text-xs">{product.category.name}</Badge>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={i < Math.floor(product.rating)
                      ? 'h-3.5 w-3.5 text-yellow-500 fill-yellow-500'
                      : 'h-3.5 w-3.5 text-muted-foreground/30'}
                  />
                ))}
                <span className="text-sm font-medium ml-1">{product.rating.toFixed(1)}</span>
                <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
              </div>
            </div>

            {/* Price */}
            <div>
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="text-2xl sm:text-3xl font-bold text-primary">
                  {formatCurrency(product.price)}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-base text-muted-foreground line-through">
                    {formatCurrency(product.originalPrice)}
                  </span>
                )}
              </div>
              {product.originalPrice && product.originalPrice > product.price && (
                <p className="text-sm text-green-600 font-medium">
                  You save {formatCurrency(product.originalPrice - product.price)}
                </p>
              )}
            </div>

            {/* Description */}
            <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>

            {/* Specs */}
            {Object.keys(specs).length > 0 && (
              <div>
                <h4 className="text-sm font-semibold mb-2">Specifications</h4>
                <div className="grid grid-cols-1 xs:grid-cols-2 gap-1.5">
                  {Object.entries(specs).map(([key, value]) => (
                    <div key={key} className="flex justify-between text-xs bg-muted rounded px-2 py-1.5">
                      <span className="text-muted-foreground capitalize">{key}</span>
                      <span className="font-medium text-right ml-2">{String(value)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <Separator />

            {/* Stock */}
            <div className="flex items-center gap-2 text-sm">
              {product.stock > 0 ? (
                <>
                  <Check className="h-4 w-4 text-green-600 shrink-0" />
                  <span className="text-green-600 font-medium">In Stock</span>
                  <span className="text-muted-foreground">({product.stock} available)</span>
                </>
              ) : (
                <span className="text-destructive font-medium">Out of Stock</span>
              )}
            </div>

            {/* Quantity + Add to Cart */}
            <div className="flex flex-col xs:flex-row gap-2">
              <div className="flex items-center border rounded-lg overflow-hidden w-fit">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-10 w-10 rounded-none"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-10 text-center text-sm font-semibold">{quantity}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-10 w-10 rounded-none"
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <Button
                className="flex-1 h-10 gap-2"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                <ShoppingCart className="h-4 w-4 shrink-0" />
                <span>Add to Cart — {formatCurrency(product.price * quantity)}</span>
              </Button>
            </div>

            {/* Wishlist + Share */}
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1 gap-2 text-sm">
                <Heart className="h-4 w-4 shrink-0" />
                Wishlist
              </Button>
              <Button variant="outline" className="flex-1 gap-2 text-sm">
                <Share2 className="h-4 w-4 shrink-0" />
                Share
              </Button>
            </div>

            <Separator />

            {/* Shipping + Warranty */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-start gap-2">
                <Truck className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold">Free Shipping</p>
                  <p className="text-xs text-muted-foreground">Orders over $50</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Shield className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold">Warranty</p>
                  <p className="text-xs text-muted-foreground">2 years coverage</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
