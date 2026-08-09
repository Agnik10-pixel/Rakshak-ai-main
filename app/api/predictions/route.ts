import { NextResponse } from 'next/server'
import { hotspots, threatTrend } from '@/lib/rakshak-services'
export function GET() { return NextResponse.json({ forecast: hotspots.map((spot) => ({ location: spot.city, next7DaysRisk: Math.min(99, spot.risk + spot.growth / 4), confidence: 0.82, driver: spot.type })), trend: threatTrend }) }
