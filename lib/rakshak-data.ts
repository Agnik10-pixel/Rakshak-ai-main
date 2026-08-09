export const navItems = [
  { label: 'Command center', href: '/' },
  { label: 'Scam analyzer', href: '/analyzer' },
  { label: 'Incidents', href: '/incidents' },
  { label: 'Fraud networks', href: '/networks' },
  { label: 'Threat map', href: '/map' },
  { label: 'Intelligence briefs', href: '/intelligence' },
]

export const incidents = [
  { id: 'RK-10482', type: 'Digital arrest', location: 'Kolkata, WB', score: 92, status: 'Critical', entities: 8, time: '8 min ago' },
  { id: 'RK-10479', type: 'UPI mule network', location: 'Pune, MH', score: 86, status: 'High', entities: 12, time: '21 min ago' },
  { id: 'RK-10465', type: 'Investment fraud', location: 'Bengaluru, KA', score: 74, status: 'Elevated', entities: 6, time: '44 min ago' },
  { id: 'RK-10451', type: 'Courier scam', location: 'Delhi, DL', score: 68, status: 'Elevated', entities: 5, time: '1 hr ago' },
  { id: 'RK-10448', type: 'KYC phishing', location: 'Hyderabad, TS', score: 61, status: 'Review', entities: 4, time: '2 hrs ago' },
]

export const clusters = [
  { id: 'RK-027', name: 'Eastern digital arrest ring', incidents: 43, phones: 17, upis: 8, exposure: '₹2.84 Cr', growth: '+37%', risk: 94 },
  { id: 'RK-014', name: 'Mule account corridor', incidents: 31, phones: 12, upis: 14, exposure: '₹1.16 Cr', growth: '+24%', risk: 87 },
  { id: 'RK-031', name: 'Guaranteed returns script', incidents: 18, phones: 7, upis: 5, exposure: '₹68.4 L', growth: '+18%', risk: 76 },
]

export const scenarios = {
  arrest: 'This is an urgent notice from the CBI cyber crime division. Your Aadhaar has been used to open a money laundering account. You are under digital arrest. Stay on this video call and transfer 48,500 rupees to the government verification account immediately. Do not tell your family or the police.',
  upi: 'Your KYC is expired. Send a verification payment of Rs 12,500 to UPI id support.verify@upi or your bank account will be blocked within 30 minutes. Call our officer on +91 98765 43210 and share the OTP.',
  investment: 'Join our exclusive crypto investment group. Guaranteed 300% returns in 7 days with zero risk. Deposit 25,000 to traderdesk@upi today. Your account manager will guide you through a private app.',
  courier: 'Customs enforcement has intercepted a parcel in your name containing narcotics. A warrant is ready. Pay the clearance bond of Rs 72,000 to avoid arrest and remain on this call while we verify your identity.',
}

export type Analysis = { score: number; label: string; summary: string; entities: { type: string; value: string }[]; indicators: { label: string; points: number; found: boolean }[] }

export function analyzeText(text: string): Analysis {
  const lower = text.toLowerCase()
  const indicators = [
    { label: 'Government impersonation', points: 20, found: /cbi|police|customs|government|enforcement|official/.test(lower) },
    { label: 'Threat of arrest', points: 18, found: /arrest|warrant|digital arrest|narcotics|legal action/.test(lower) },
    { label: 'Urgency / time pressure', points: 15, found: /urgent|immediately|within \d+ minutes|today|30 minutes/.test(lower) },
    { label: 'Financial demand', points: 14, found: /transfer|pay|deposit|rs\.?|rupees|payment|\d{3,}/.test(lower) },
    { label: 'Isolation request', points: 12, found: /do not tell|stay on|private|family|remain on this call/.test(lower) },
    { label: 'Identity verification pressure', points: 8, found: /aadhaar|kyc|otp|verify|identity/.test(lower) },
    { label: 'Secrecy demand', points: 7, found: /secret|don't share|do not tell/.test(lower) },
    { label: 'Known scam pattern match', points: 5, found: /guaranteed|crypto|parcel|account.*blocked|money laundering/.test(lower) },
  ]
  const score = Math.min(100, indicators.filter(i => i.found).reduce((sum, i) => sum + i.points, 0))
  const phones = text.match(/(?:\+91[\s-]?)?[6-9]\d{9}/g) ?? []
  const upis = text.match(/[\w.-]+@[\w.-]+/g) ?? []
  const amounts = text.match(/(?:rs\.?|rupees?)\s?[\d,]+/gi) ?? []
  const entities = [...phones.map(value => ({ type: 'Phone', value })), ...upis.map(value => ({ type: 'UPI ID', value })), ...amounts.map(value => ({ type: 'Amount', value }))]
  return { score, label: score >= 75 ? 'Critical threat' : score >= 50 ? 'High-risk lead' : 'Needs review', summary: score >= 75 ? 'Multiple coercion and payment indicators match a known social-engineering pattern. Preserve evidence and escalate for human review.' : 'Some suspicious indicators were detected. Validate the sender and transaction details before taking action.', entities, indicators }
}
