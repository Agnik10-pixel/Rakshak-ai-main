import { NextResponse } from 'next/server'
import { hotspots } from '@/lib/rakshak-services'
export function GET() { return NextResponse.json({ center: [22.5, 79], hotspots, heatmap: hotspots.map((spot) => ({ ...spot, intensity: spot.risk / 100 })) }) }
