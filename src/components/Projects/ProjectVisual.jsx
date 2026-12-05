import {
  ArrowRight,
  Database,
  Layers,
  Server,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Users,
} from 'lucide-react'

function BankApiVisual() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0c0e1a] p-4 text-[#edeffc]">
      <div className="flex items-center justify-between font-mono text-[10px] text-[#8b8fa8]">
        <span className="flex items-center gap-1.5 text-[#34d399]">
          <ShieldCheck size={12} /> CORE BANKING FLOW
        </span>
        <span>Java · OOP</span>
      </div>

      <div className="flex items-center justify-between gap-1.5 px-0.5">
        <div className="flex flex-col items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2 text-center">
          <Users size={13} className="text-[#60a5fa]" />
          <span className="font-mono text-[9px] text-[#cbd5e1]">Account</span>
        </div>

        <ArrowRight size={12} className="shrink-0 text-[#4f6bff]" />

        <div className="flex flex-col items-center gap-1 rounded-lg border border-[#4f6bff]/45 bg-[#4f6bff]/15 px-2.5 py-2 text-center">
          <Server size={13} className="text-[#a78bfa]" />
          <span className="font-mono text-[9px] font-medium text-white">Ledger API</span>
        </div>

        <ArrowRight size={12} className="shrink-0 text-[#9b5cff]" />

        <div className="flex flex-col items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2 text-center">
          <Database size={13} className="text-[#34d399]" />
          <span className="font-mono text-[9px] text-[#cbd5e1]">History</span>
        </div>
      </div>

      <div className="flex items-center gap-1.5 font-mono text-[9px]">
        <span className="rounded bg-[#10b981]/15 px-1.5 py-0.5 text-[#34d399]">DEPOSIT</span>
        <span className="rounded bg-[#4f6bff]/15 px-1.5 py-0.5 text-[#93c5fd]">WITHDRAW</span>
        <span className="rounded bg-[#9b5cff]/15 px-1.5 py-0.5 text-[#d8b4fe]">TRANSFER</span>
      </div>
    </div>
  )
}

function EcommerceVisual() {
  const products = [
    { name: 'Hoodie Pro', price: '$29', accent: 'from-[#4f6bff]/40 to-[#9b5cff]/40' },
    { name: 'Keycap Set', price: '$18', accent: 'from-[#10b981]/35 to-[#4f6bff]/35' },
    { name: 'Desk Mat', price: '$14', accent: 'from-[#9b5cff]/40 to-[#ec4899]/30' },
  ]
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0c0e1a] p-4 text-[#edeffc]">
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="flex items-center gap-1.5 text-[#edeffc]">
          <ShoppingBag size={12} className="text-[#a78bfa]" /> Full-Stack Store
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#4f6bff]/20 px-2 py-0.5 text-[9px] text-[#93c5fd]">
          <ShoppingCart size={10} /> Cart (3)
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {products.map((item) => (
          <div
            key={item.name}
            className="rounded-lg border border-white/10 bg-white/[0.03] p-1.5"
          >
            <div className={`h-7 w-full rounded bg-linear-to-br ${item.accent}`} />
            <p className="mt-1 truncate font-mono text-[8px] text-[#cbd5e1]">
              {item.name}
            </p>
            <p className="font-mono text-[8.5px] font-semibold text-[#34d399]">
              {item.price}
            </p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between font-mono text-[9px] text-[#8b8fa8]">
        <span>Catalog · Cart · Checkout</span>
        <span className="text-[#34d399]">REST + SQL</span>
      </div>
    </div>
  )
}

function DashboardVisual() {
  const bars = [42, 68, 52, 85, 74, 96, 62]
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0c0e1a] p-4 text-[#edeffc]">
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="text-[#edeffc]">Anteiku Admin</span>
        <span className="rounded bg-[#10b981]/15 px-1.5 py-0.5 text-[9px] text-[#34d399]">
          1688 Sync
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
          <p className="font-mono text-[8px] text-[#8b8fa8]">ORDERS</p>
          <p className="mt-0.5 font-display text-xs font-semibold text-white">128</p>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
          <p className="font-mono text-[8px] text-[#8b8fa8]">STOCK</p>
          <p className="mt-0.5 font-display text-xs font-semibold text-[#34d399]">340</p>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
          <p className="font-mono text-[8px] text-[#8b8fa8]">PENDING</p>
          <p className="mt-0.5 font-display text-xs font-semibold text-[#a78bfa]">14</p>
        </div>
      </div>

      <div className="flex h-9 items-end gap-1.5 rounded-lg border border-white/5 bg-white/[0.02] px-2.5 py-1.5">
        {bars.map((height, i) => (
          <div
            key={i}
            className="flex-1 rounded-t bg-linear-to-t from-[#4f6bff] to-[#9b5cff] opacity-85"
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
    </div>
  )
}

function HotelErdVisual() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0c0e1a] p-4 text-[#edeffc]">
      <div className="flex items-center justify-between font-mono text-[10px] text-[#8b8fa8]">
        <span className="flex items-center gap-1.5 text-[#60a5fa]">
          <Database size={12} /> MYSQL SCHEMA (3NF)
        </span>
        <span>ERD</span>
      </div>

      <div className="grid grid-cols-3 items-center gap-1.5 font-mono text-[8.5px]">
        <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2">
          <div className="border-b border-white/10 pb-1 font-semibold text-[#34d399]">guests</div>
          <div className="mt-1 text-[#94a3b8]">PK guest_id</div>
          <div className="text-[#94a3b8]">full_name</div>
        </div>

        <div className="rounded-lg border border-[#9b5cff]/40 bg-[#9b5cff]/12 p-2">
          <div className="border-b border-white/10 pb-1 font-semibold text-[#d8b4fe]">bookings</div>
          <div className="mt-1 text-[#cbd5e1]">FK guest_id</div>
          <div className="text-[#cbd5e1]">FK room_id</div>
        </div>

        <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2">
          <div className="border-b border-white/10 pb-1 font-semibold text-[#60a5fa]">rooms</div>
          <div className="mt-1 text-[#94a3b8]">PK room_id</div>
          <div className="text-[#94a3b8]">price_night</div>
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[9px] text-[#8b8fa8]">
        <span>1:N Foreign Keys</span>
        <span className="text-[#34d399]">Normalized SQL</span>
      </div>
    </div>
  )
}

function StudentUiVisual() {
  const rows = [
    { id: 'SE-01', name: 'Dara S.', status: 'Active' },
    { id: 'SE-02', name: 'Vathana K.', status: 'Active' },
    { id: 'SE-03', name: 'Srey P.', status: 'Enrolled' },
  ]
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0c0e1a] p-4 text-[#edeffc]">
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="flex items-center gap-1.5 text-[#a78bfa]">
          <Layers size={12} /> Student Directory
        </span>
        <span className="text-[#8b8fa8]">React UI</span>
      </div>

      <div className="space-y-1.5">
        {rows.map((row) => (
          <div
            key={row.id}
            className="flex items-center justify-between rounded-md border border-white/8 bg-white/[0.03] px-2.5 py-1 font-mono text-[9.5px]"
          >
            <div className="flex items-center gap-2">
              <span className="text-[#60a5fa]">{row.id}</span>
              <span className="text-[#e2e8f0]">{row.name}</span>
            </div>
            <span className="rounded bg-[#10b981]/15 px-1.5 py-0.5 text-[8.5px] text-[#34d399]">
              {row.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function ProjectVisual({ visual, image, alt }) {
  if (visual === 'image' && image) {
    return (
      <img
        src={image}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    )
  }

  switch (visual) {
    case 'bank-api':
      return <BankApiVisual />
    case 'ecommerce':
      return <EcommerceVisual />
    case 'dashboard':
      return <DashboardVisual />
    case 'hotel-erd':
      return <HotelErdVisual />
    case 'student-ui':
      return <StudentUiVisual />
    default:
      return <BankApiVisual />
  }
}

export default ProjectVisual
