import { NextResponse } from 'next/server';

// Cart is now managed client-side via Zustand.
export async function GET() {
  return NextResponse.json({ items: [] });
}
