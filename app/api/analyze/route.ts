import { NextResponse } from 'next/server'
import { analyzeMessage } from '@/lib/rakshak-services'

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const text = body && typeof body.text === 'string' ? body.text.trim() : body && typeof body.input === 'string' ? body.input.trim() : ''
  if (text.length < 10) return NextResponse.json({ error: 'Provide at least 10 characters of communication text.' }, { status: 400 })
  return NextResponse.json({ ...analyzeMessage(text), generatedAt: new Date().toISOString(), disclaimer: 'Synthetic AI-generated lead. Human verification required.' })
}
