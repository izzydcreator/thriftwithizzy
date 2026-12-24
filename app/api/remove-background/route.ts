import { NextResponse } from 'next/server';
export const runtime = 'nodejs';
export async function POST(request: Request) {
  const form = await request.formData();
  const file = form.get('image');
  if (!(file instanceof File)) return NextResponse.json({ error: 'An image file is required.' }, { status: 400 });
  const apiKey = process.env.REMOVE_BG_API_KEY;
  if (!apiKey) {
    const bytes = Buffer.from(await file.arrayBuffer());
    return NextResponse.json({ mode: 'mock', imageData: `data:${file.type || 'image/jpeg'};base64,${bytes.toString('base64')}`, message: 'Demo processing used. Add REMOVE_BG_API_KEY to enable remove.bg.' });
  }
  const removeForm = new FormData(); removeForm.append('image_file', file); removeForm.append('size', 'auto');
  const response = await fetch('https://api.remove.bg/v1.0/removebg', { method: 'POST', headers: { 'X-Api-Key': apiKey }, body: removeForm });
  if (!response.ok) return NextResponse.json({ error: 'Background removal could not be completed. The original image remains available.' }, { status: 502 });
  const result = Buffer.from(await response.arrayBuffer());
  return NextResponse.json({ mode: 'remove.bg', imageData: `data:image/png;base64,${result.toString('base64')}` });
}
