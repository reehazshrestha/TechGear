'use client';

import { Header } from '@/components/header';
import { SupportSection } from '@/components/support-section';
import { CartDrawer } from '@/components/cart-drawer';
import { Footer } from '@/components/footer';

export default function SupportPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <CartDrawer />
      <main className="flex-1 pt-20">
        <SupportSection />
      </main>
      <Footer />
    </div>
  );
}
