import { NextResponse } from 'next/server'
import { clusters, getGraph, hotspots, incidents } from '@/lib/rakshak-services'
export function GET() { return NextResponse.json({ clusters, hotspots, incidents, graph: getGraph(), generatedAt: new Date().toISOString(), disclaimer: 'Synthetic demo intelligence. Human verification is required.' }) }
