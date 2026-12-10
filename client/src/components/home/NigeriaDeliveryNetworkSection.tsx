import React, { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Package, Stethoscope, Truck, Wrench } from 'lucide-react'
import { HeaderTextReveal, SectionReveal } from '../common/Reveal'

interface NigeriaCity {
  id: string
  name: string
  lat: number
  lng: number
  isMajorHub?: boolean
  hubBadge?: string
}

type DeliveryCategory = 'oem_equipment' | 'consumables' | 'biomedical_sla' | 'turnkey_dispatch'

interface DeliveryEventTemplate {
  category: DeliveryCategory
  label: string
  fromId: string
  toId: string
  detail: string
}

// Accurate Nigeria border polygon in [lng, lat]
const NIGERIA_POLYGON: [number, number][] = [
  [2.72, 6.42],
  [2.75, 7.95],
  [3.12, 9.25],
  [3.62, 10.6],
  [3.68, 11.75],
  [4.15, 12.65],
  [4.45, 13.7],
  [5.65, 13.86],
  [6.95, 13.35],
  [8.1, 13.1],
  [9.6, 12.95],
  [11.2, 13.35],
  [12.75, 13.68],
  [13.65, 13.45],
  [14.22, 12.45],
  [14.6, 11.4],
  [13.55, 10.35],
  [13.05, 9.25],
  [12.2, 8.2],
  [11.5, 7.15],
  [10.2, 6.6],
  [9.4, 5.9],
  [8.75, 4.95],
  [8.2, 4.55],
  [7.1, 4.35],
  [5.85, 4.35],
  [5.25, 5.15],
  [4.4, 6.25],
  [3.35, 6.42],
]

const NIGERIA_CITIES: NigeriaCity[] = [
  // 3 Major Office Hubs
  { id: 'lagos', name: 'Lagos (HQ)', lat: 6.52, lng: 3.38, isMajorHub: true, hubBadge: 'HQ' },
  { id: 'abuja', name: 'Abuja', lat: 9.08, lng: 7.49, isMajorHub: true, hubBadge: 'Hub' },
  { id: 'kano', name: 'Kano', lat: 12.0, lng: 8.52, isMajorHub: true, hubBadge: 'Hub' },
  // Other Delivery Cities
  { id: 'sokoto', name: 'Sokoto', lat: 13.06, lng: 5.24 },
  { id: 'maiduguri', name: 'Maiduguri', lat: 11.83, lng: 13.15 },
  { id: 'gombe', name: 'Gombe', lat: 10.29, lng: 11.17 },
  { id: 'jos', name: 'Jos', lat: 9.9, lng: 8.86 },
  { id: 'ibadan', name: 'Ibadan', lat: 7.38, lng: 3.95 },
  { id: 'benin', name: 'Benin City', lat: 6.34, lng: 5.63 },
  { id: 'enugu', name: 'Enugu', lat: 6.46, lng: 7.55 },
  { id: 'ph', name: 'Port Harcourt', lat: 4.82, lng: 7.05 },
]

const DELIVERY_TEMPLATES: DeliveryEventTemplate[] = [
  {
    category: 'consumables',
    label: 'Dialysis Consumables',
    fromId: 'lagos',
    toId: 'ibadan',
    detail: '48 cartons',
  },
  {
    category: 'oem_equipment',
    label: 'OEM Equipment',
    fromId: 'abuja',
    toId: 'gombe',
    detail: 'CT & Ultrasound',
  },
  {
    category: 'biomedical_sla',
    label: 'Biomedical SLA',
    fromId: 'kano',
    toId: 'maiduguri',
    detail: 'Eng. Dispatch',
  },
  {
    category: 'turnkey_dispatch',
    label: 'Turnkey Dispatch',
    fromId: 'lagos',
    toId: 'ph',
    detail: 'ICU Monitors',
  },
  {
    category: 'consumables',
    label: 'Lab Reagents',
    fromId: 'abuja',
    toId: 'enugu',
    detail: '32 kits',
  },
  {
    category: 'biomedical_sla',
    label: 'Biomedical SLA',
    fromId: 'kano',
    toId: 'sokoto',
    detail: 'Calibration',
  },
  {
    category: 'oem_equipment',
    label: 'OEM Equipment',
    fromId: 'lagos',
    toId: 'benin',
    detail: 'Dialysis Unit',
  },
  {
    category: 'turnkey_dispatch',
    label: 'Turnkey Dispatch',
    fromId: 'abuja',
    toId: 'jos',
    detail: 'Oxygen Manifold',
  },
]

const CATEGORY_STYLE: Record<
  DeliveryCategory,
  { bg: string; dotColor: string; stroke: string; icon: React.ElementType; legendLabel: string }
> = {
  oem_equipment: {
    bg: 'bg-sudabelt-navy text-white',
    dotColor: 'bg-sudabelt-navy',
    stroke: '#001142',
    icon: Stethoscope,
    legendLabel: 'OEM Equipment',
  },
  consumables: {
    bg: 'bg-sudabelt-green text-white',
    dotColor: 'bg-sudabelt-green',
    stroke: '#006837',
    icon: Package,
    legendLabel: 'Consumables',
  },
  biomedical_sla: {
    bg: 'bg-[#0A6FC0] text-white',
    dotColor: 'bg-[#0A6FC0]',
    stroke: '#0A6FC0',
    icon: Wrench,
    legendLabel: 'Biomedical SLA',
  },
  turnkey_dispatch: {
    bg: 'bg-emerald-600 text-white',
    dotColor: 'bg-emerald-600',
    stroke: '#059669',
    icon: Truck,
    legendLabel: 'Turnkey Dispatch',
  },
}

const MAP_WIDTH = 600
const MAP_HEIGHT = 480
const LNG_MIN = 2.5
const LNG_MAX = 14.9
const LAT_MIN = 4.1
const LAT_MAX = 14.1

function projectPoint(lat: number, lng: number): { x: number; y: number } {
  const x = ((lng - LNG_MIN) / (LNG_MAX - LNG_MIN)) * (MAP_WIDTH - 60) + 30
  const y = ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * (MAP_HEIGHT - 60) + 30
  return { x, y }
}

function pointInPolygon(lng: number, lat: number, poly: [number, number][]): boolean {
  let inside = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0]
    const yi = poly[i][1]
    const xj = poly[j][0]
    const yj = poly[j][1]
    const intersect =
      yi > lat !== yj > lat && lng < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi
    if (intersect) inside = !inside
  }
  return inside
}

interface LiveDeliveryRow extends DeliveryEventTemplate {
  uid: number
}

const NigeriaDeliveryNetworkSection: React.FC = () => {
  const tickRef = useRef(0)
  const [tick, setTick] = useState(0)
  const [totalDeliveries, setTotalDeliveries] = useState(2383)
  const [feed, setFeed] = useState<LiveDeliveryRow[]>(() =>
    DELIVERY_TEMPLATES.slice(0, 6).map((item, idx) => ({ ...item, uid: 100 - idx }))
  )

  // Generate Nigeria dot-matrix grid once
  const mapDots = useMemo(() => {
    const dots: { x: number; y: number }[] = []
    for (let lng = 2.7; lng <= 14.7; lng += 0.24) {
      for (let lat = 4.3; lat <= 13.9; lat += 0.24) {
        if (pointInPolygon(lng, lat, NIGERIA_POLYGON)) {
          dots.push(projectPoint(lat, lng))
        }
      }
    }
    return dots
  }, [])

  const cityMap = useMemo(() => {
    const map: Record<string, NigeriaCity & { x: number; y: number }> = {}
    for (const c of NIGERIA_CITIES) {
      map[c.id] = { ...c, ...projectPoint(c.lat, c.lng) }
    }
    return map
  }, [])

  useEffect(() => {
    const timer = window.setInterval(() => {
      tickRef.current += 1
      const nextTick = tickRef.current
      const tpl = DELIVERY_TEMPLATES[(nextTick + 5) % DELIVERY_TEMPLATES.length]
      setTick(nextTick)
      setFeed((curr) => [{ ...tpl, uid: nextTick * 1000 + Date.now() }, ...curr].slice(0, 6))
      setTotalDeliveries((n) => n + 1)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [])

  // Active 3 simultaneous arcs shown on the Nigeria map
  const activeArcs = feed.slice(0, 3)

  return (
    <section className="py-16 lg:py-20 bg-[#F9FBFD] border-t border-sudabelt-border overflow-hidden">
      <div className="sudabelt-container">
        {/* Minimal Section Header */}
        <div className="mb-8">
          <HeaderTextReveal>
            <span className="text-eyebrow text-sudabelt-green">NATIONWIDE DISPATCH</span>
            <h2 className="text-section-heading text-sudabelt-navy mt-1.5">
              Active Across Nigeria.
            </h2>
          </HeaderTextReveal>
        </div>

        {/* Qreva-Style Split: Left Dotted Nigeria Map + Right Live Deliveries Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Dotted Map of Nigeria with Thin Border, 3 Highlighted Hubs & Curved Delivery Arcs */}
          <SectionReveal direction="right" className="lg:col-span-7 relative">
            <div
              className="relative w-full max-w-[620px] mx-auto"
              style={{ perspective: '1000px' }}
            >
              <div
                className="relative"
                style={{
                  transform: 'rotateX(10deg) rotateZ(-2deg)',
                  transformStyle: 'preserve-3d',
                }}
              >
                <svg
                  viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
                  className="w-full h-auto overflow-visible"
                  role="img"
                  aria-label="Map of Nigeria showing Sudabelt Medical regional hubs in Lagos, Abuja, and Kano with active delivery routes"
                >
                  {/* Dotted Nigeria Silhouette (Bolder Dots, No Border) */}
                  {mapDots.map((d, i) => (
                    <circle
                      key={i}
                      cx={d.x}
                      cy={d.y}
                      r={2.9}
                      fill="#94A3B8"
                      opacity={0.78}
                    />
                  ))}

                  {/* Animated Curved Delivery Arcs from Major Hubs to Other Cities */}
                  {activeArcs.map((arc, idx) => {
                    const from = cityMap[arc.fromId]
                    const to = cityMap[arc.toId]
                    if (!from || !to) return null
                    const mx = (from.x + to.x) / 2
                    const my = Math.min(from.y, to.y) - 48 - idx * 10
                    const pathD = `M ${from.x} ${from.y} Q ${mx} ${my} ${to.x} ${to.y}`
                    const style = CATEGORY_STYLE[arc.category]

                    return (
                      <g key={`${arc.uid}-${tick}`}>
                        <motion.path
                          d={pathD}
                          fill="none"
                          stroke={style.stroke}
                          strokeWidth={2.2}
                          strokeLinecap="round"
                          initial={{ pathLength: 0, opacity: 0.2 }}
                          animate={{ pathLength: 1, opacity: 0.85 }}
                          transition={{ duration: 1.5, ease: 'easeInOut' }}
                        />
                        {/* Travelling Beacon Along Arc */}
                        <motion.circle
                          r={3.8}
                          fill={style.stroke}
                          initial={{ cx: from.x, cy: from.y, opacity: 1 }}
                          animate={{
                            cx: [from.x, mx, to.x],
                            cy: [from.y, my, to.y],
                            opacity: [0.9, 1, 0],
                          }}
                          transition={{ duration: 1.8, ease: 'easeInOut' }}
                        />
                      </g>
                    )
                  })}

                  {/* City Nodes & Labels */}
                  {NIGERIA_CITIES.map((city) => {
                    const pt = cityMap[city.id]
                    if (!pt) return null
                    if (city.isMajorHub) {
                      return (
                        <g key={city.id}>
                          {/* Pulsing Highlight Halo for 3 Major Office Hubs */}
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r={14}
                            fill="#006837"
                            opacity={0.18}
                            className="animate-ping"
                            style={{ transformOrigin: `${pt.x}px ${pt.y}px` }}
                          />
                          <circle cx={pt.x} cy={pt.y} r={9} fill="#006837" opacity={0.25} />
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r={5}
                            fill="#001142"
                            stroke="#FFFFFF"
                            strokeWidth={1.8}
                          />
                          <text
                            x={pt.x + 11}
                            y={pt.y + 4}
                            className="text-[12px] font-extrabold fill-[#001142]"
                          >
                            {city.name}
                          </text>
                        </g>
                      )
                    }

                    return (
                      <g key={city.id}>
                        <circle cx={pt.x} cy={pt.y} r={6} fill="#3FA9F5" opacity={0.2} />
                        <circle cx={pt.x} cy={pt.y} r={3.2} fill="#0A6FC0" />
                        <text
                          x={pt.x + 8}
                          y={pt.y + 3}
                          className="text-[10.5px] font-semibold fill-[#475569]"
                        >
                          {city.name}
                        </text>
                      </g>
                    )
                  })}
                </svg>
              </div>
            </div>
          </SectionReveal>

          {/* Right: Live Activity Deliveries Card */}
          <SectionReveal direction="left" className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-sudabelt-border shadow-card p-5 sm:p-6">
              {/* Top Header */}
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-sudabelt-border mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-sudabelt-green animate-pulse" />
                  <span className="text-xs font-extrabold text-sudabelt-navy">Live activity</span>
                </div>
                <span className="text-xs font-bold font-mono text-sudabelt-navy">
                  {totalDeliveries.toLocaleString()} deliveries
                </span>
              </div>

              {/* Capped 6 Live Delivery Rows (Fixed Height, Never Stretches) */}
              <div className="space-y-2 h-[338px] overflow-hidden">
                {feed.slice(0, 6).map((item) => {
                    const style = CATEGORY_STYLE[item.category]
                    const IconComp = style.icon
                    const fromName = cityMap[item.fromId]?.name.replace(' (HQ)', '') || item.fromId
                    const toName = cityMap[item.toId]?.name || item.toId

                    return (
                      <motion.div
                        key={item.uid}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.28 }}
                        className="h-[50px] rounded-xl bg-[#F4F7FA] border border-slate-200/70 px-3.5 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${style.bg}`}
                          >
                            <IconComp className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-extrabold text-sudabelt-navy truncate">
                              {item.label}
                            </p>
                            <p className="text-[11px] text-sudabelt-muted truncate">
                              {fromName} → {toName}
                            </p>
                          </div>
                        </div>

                        <span className="text-xs font-bold font-mono text-sudabelt-navy shrink-0">
                          {item.detail}
                        </span>
                      </motion.div>
                    )
                  })}
              </div>

              {/* Legend + Note */}
              <div className="mt-5 pt-3.5 border-t border-sudabelt-border">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] font-semibold text-sudabelt-body">
                  {Object.values(CATEGORY_STYLE).map((st) => (
                    <span key={st.legendLabel} className="inline-flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${st.dotColor}`} />
                      {st.legendLabel}
                    </span>
                  ))}
                </div>
                <p className="text-[10.5px] text-sudabelt-muted mt-2">
                  Simulated logistics activity, for illustration.
                </p>
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  )
}

export default NigeriaDeliveryNetworkSection
