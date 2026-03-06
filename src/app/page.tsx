'use client';

import { Header } from '@/components/header';
import { HeroSection } from '@/components/hero-section';
import { CategoriesSection } from '@/components/categories-section';
import { FeaturedSection } from '@/components/featured-section';
import { ProductsSection } from '@/components/products-section';
import { CartDrawer } from '@/components/cart-drawer';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <CartDrawer />
      <main className="flex-1">
        <HeroSection />
        <CategoriesSection />
        <FeaturedSection />
        <ProductsSection />
      </main>
      <Footer />
    </div>
  );
}
