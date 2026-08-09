import { NextResponse } from 'next/server'
import { incidents } from '@/lib/rakshak-services'
export function GET(request: Request) { const url = new URL(request.url); const query = (url.searchParams.get('q') ?? '').toLowerCase(); const risk = url.searchParams.get('risk'); const filtered = incidents.filter((item) => (!query || `${item.id} ${item.type} ${item.location}`.toLowerCase().includes(query)) && (!risk || item.status.toLowerCase() === risk.toLowerCase())); return NextResponse.json({ data: filtered, total: filtered.length }) }
