import { NextResponse } from 'next/server'
import { analyzeText } from '@/lib/rakshak-data'

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  if (!body || typeof body.text !== 'string' || body.text.trim().length < 10) return NextResponse.json({ error: 'Provide at least 10 characters of communication text.' }, { status: 400 })
  return NextResponse.json({ ...analyzeText(body.text), generatedAt: new Date().toISOString(), disclaimer: 'Synthetic AI-generated lead. Human verification required.' })
}
