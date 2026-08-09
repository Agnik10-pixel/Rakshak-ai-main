import { analyzeText, clusters, incidents, type Analysis } from './rakshak-data'

export const threatTrend = Array.from({ length: 30 }, (_, index) => ({ day: index + 1, incidents: 42 + ((index * 17) % 31), critical: 6 + ((index * 7) % 12) }))
export const hotspots = [
  { city: 'Kolkata', state: 'West Bengal', lat: 22.5726, lng: 88.3639, incidents: 43, growth: 37, risk: 94, type: 'Digital arrest' },
  { city: 'Pune', state: 'Maharashtra', lat: 18.5204, lng: 73.8567, incidents: 31, growth: 24, risk: 87, type: 'UPI mule network' },
  { city: 'Bengaluru', state: 'Karnataka', lat: 12.9716, lng: 77.5946, incidents: 18, growth: 18, risk: 76, type: 'Investment fraud' },
  { city: 'Delhi', state: 'Delhi', lat: 28.6139, lng: 77.209, incidents: 22, growth: 11, risk: 68, type: 'Courier scam' },
]
export function getDashboard() { return { totals: { incidents: 2847, clusters: 126, highRisk: 27, exposure: '₹18.6 Cr' }, trend: threatTrend, clusters, incidents: incidents.slice(0, 5), hotspots } }
export function getIncident(id: string) { return incidents.find((incident) => incident.id === id) ?? incidents[0] }
export function analyzeMessage(input: string): Analysis & { recommendations: string[]; scenario: string } { const result = analyzeText(input); return { ...result, scenario: result.score >= 75 ? 'Social engineering / digital arrest' : 'Suspicious communication', recommendations: result.score >= 75 ? ['Do not transfer funds or share OTPs', 'Preserve the full conversation and caller details', 'Report to 1930 and escalate for investigator review'] : ['Verify through an official channel', 'Do not click links or share identity documents'] } }
export function getGraph() { return { nodes: ['RK-027', '+91 98765 43210', 'support.verify@upi', 'RK-10482', 'Kolkata', 'RK-014', 'mule.account@upi'].map((id, index) => ({ id, group: index === 0 || index === 5 ? 'cluster' : index === 4 ? 'location' : 'entity' })), edges: [['RK-027', '+91 98765 43210'], ['RK-027', 'support.verify@upi'], ['RK-027', 'RK-10482'], ['RK-10482', 'Kolkata'], ['RK-014', 'mule.account@upi']] } }
export { clusters, incidents }
