'use client';

import { Header } from '@/components/header';
import { CompanySection } from '@/components/company-section';
import { CartDrawer } from '@/components/cart-drawer';
import { Footer } from '@/components/footer';

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <CartDrawer />
      <main className="flex-1 pt-20">
        <CompanySection />
      </main>
      <Footer />
    </div>
  );
}
