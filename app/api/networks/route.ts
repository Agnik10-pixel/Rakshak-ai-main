import { NextResponse } from 'next/server'
import { getGraph, clusters } from '@/lib/rakshak-services'
export function GET() { return NextResponse.json({ clusters, ...getGraph() }) }
