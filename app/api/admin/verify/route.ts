import { NextResponse } from 'next/server';
export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const expected = process.env.ADMIN_PASSWORD || '123456';
  if (typeof body.password !== 'string' || body.password !== expected) return NextResponse.json({ ok: false, message: 'That password did not match.' }, { status: 401 });
  return NextResponse.json({ ok: true });
}
