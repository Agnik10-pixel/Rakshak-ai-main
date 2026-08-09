import { NextResponse } from 'next/server'
import { getDashboard } from '@/lib/rakshak-services'
export function GET() { return NextResponse.json(getDashboard()) }
