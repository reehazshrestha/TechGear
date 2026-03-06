import { NextRequest, NextResponse } from 'next/server';
import { products } from '@/lib/data';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const featured = searchParams.get('featured');
  const search = searchParams.get('search');
  const limit = searchParams.get('limit');

  let result = [...products];

  if (category) {
    result = result.filter((p) => p.category.slug === category);
  }

  if (featured === 'true') {
    result = result.filter((p) => p.featured);
  }

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }

  if (limit) {
    result = result.slice(0, parseInt(limit));
  }

  return NextResponse.json(result);
}
