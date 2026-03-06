import { NextResponse } from 'next/server';
import { categories, products } from '@/lib/data';

export async function GET() {
  const result = categories.map((cat) => ({
    ...cat,
    _count: {
      products: products.filter((p) => p.categoryId === cat.id).length,
    },
  }));

  return NextResponse.json(result);
}
