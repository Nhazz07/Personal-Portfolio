import {
  ArrowRight,
  BookOpen,
  Database,
  GraduationCap,
  Layers,
  Server,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Users,
} from 'lucide-react'

function EdunityVisual() {
  const pillars = [
    { label: 'COURSES', value: 'Free', tone: 'text-[#67e8f9]' },
    { label: 'STUDY HUB', value: 'Open', tone: 'text-[#38bdf8]' },
    { label: 'ACCESS', value: '100%', tone: 'text-white' },
  ]
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#080d17] p-4 text-[#f1f5f9]">
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="flex items-center gap-1.5 font-semibold text-[#67e8f9]">
          <GraduationCap size={13} /> EDUNITY · REANCIRCLE
        </span>
        <span className="rounded-full border border-[#38bdf8]/40 bg-[#2563eb]/20 px-2 py-0.5 text-[9px] text-[#bae6fd]">
          Free Forever
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {pillars.map((item) => (
          <div
            key={item.label}
            className="rounded-lg border border-white/10 bg-white/[0.04] p-2"
          >
            <p className="font-mono text-[8px] text-slate-400">{item.label}</p>
            <p className={`mt-0.5 font-display text-xs font-semibold ${item.tone}`}>
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between font-mono text-[9px] text-slate-400">
        <span className="inline-flex items-center gap-1 text-slate-300">
          <BookOpen size={10} className="text-[#38bdf8]" /> Learn Everything Free
        </span>
        <span className="text-[#67e8f9]">Student Community</span>
      </div>
    </div>
  )
}

function BankApiVisual() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#080d17] p-4 text-[#f1f5f9]">
      <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
        <span className="flex items-center gap-1.5 text-[#67e8f9]">
          <ShieldCheck size={12} /> CORE BANKING FLOW
        </span>
        <span>Java · OOP</span>
      </div>

      <div className="flex items-center justify-between gap-1.5 px-0.5">
        <div className="flex flex-col items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2 text-center">
          <Users size={13} className="text-[#60a5fa]" />
          <span className="font-mono text-[9px] text-slate-300">Account</span>
        </div>

        <ArrowRight size={12} className="shrink-0 text-[#3b82f6]" />

        <div className="flex flex-col items-center gap-1 rounded-lg border border-[#38bdf8]/45 bg-[#2563eb]/20 px-2.5 py-2 text-center">
          <Server size={13} className="text-[#67e8f9]" />
          <span className="font-mono text-[9px] font-medium text-white">Ledger API</span>
        </div>

        <ArrowRight size={12} className="shrink-0 text-[#38bdf8]" />

        <div className="flex flex-col items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2 text-center">
          <Database size={13} className="text-[#60a5fa]" />
          <span className="font-mono text-[9px] text-slate-300">Oracle DB</span>
        </div>
      </div>

      <div className="flex items-center gap-1.5 font-mono text-[9px]">
        <span className="rounded bg-[#67e8f9]/15 px-1.5 py-0.5 text-[#67e8f9]">DEPOSIT</span>
        <span className="rounded bg-[#2563eb]/25 px-1.5 py-0.5 text-[#93c5fd]">WITHDRAW</span>
        <span className="rounded bg-[#38bdf8]/18 px-1.5 py-0.5 text-[#bae6fd]">TRANSFER</span>
      </div>
    </div>
  )
}

function EcommerceVisual() {
  const products = [
    { name: 'Hoodie Pro', price: '$29', accent: 'from-[#2563eb]/45 to-[#38bdf8]/40' },
    { name: 'Keycap Set', price: '$18', accent: 'from-[#0284c7]/45 to-[#67e8f9]/35' },
    { name: 'Desk Mat', price: '$14', accent: 'from-[#1d4ed8]/45 to-[#38bdf8]/35' },
  ]
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#080d17] p-4 text-[#f1f5f9]">
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="flex items-center gap-1.5 text-slate-100">
          <ShoppingBag size={12} className="text-[#38bdf8]" /> Full-Stack Store
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#2563eb]/25 px-2 py-0.5 text-[9px] text-[#93c5fd]">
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
            <p className="mt-1 truncate font-mono text-[8px] text-slate-300">
              {item.name}
            </p>
            <p className="font-mono text-[8.5px] font-semibold text-[#67e8f9]">
              {item.price}
            </p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between font-mono text-[9px] text-slate-400">
        <span>Catalog · Cart · Checkout</span>
        <span className="text-[#67e8f9]">REST + SQL</span>
      </div>
    </div>
  )
}

function HotelErdVisual() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#080d17] p-4 text-[#f1f5f9]">
      <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
        <span className="flex items-center gap-1.5 text-[#60a5fa]">
          <Database size={12} /> MYSQL SCHEMA (3NF)
        </span>
        <span>ERD</span>
      </div>

      <div className="grid grid-cols-3 items-center gap-1.5 font-mono text-[8.5px]">
        <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2">
          <div className="border-b border-white/10 pb-1 font-semibold text-[#67e8f9]">guests</div>
          <div className="mt-1 text-slate-400">PK guest_id</div>
          <div className="text-slate-400">full_name</div>
        </div>

        <div className="rounded-lg border border-[#38bdf8]/45 bg-[#2563eb]/18 p-2">
          <div className="border-b border-white/10 pb-1 font-semibold text-[#93c5fd]">bookings</div>
          <div className="mt-1 text-slate-200">FK guest_id</div>
          <div className="text-slate-200">FK room_id</div>
        </div>

        <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2">
          <div className="border-b border-white/10 pb-1 font-semibold text-[#60a5fa]">rooms</div>
          <div className="mt-1 text-slate-400">PK room_id</div>
          <div className="text-slate-400">price_night</div>
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[9px] text-slate-400">
        <span>1:N Foreign Keys</span>
        <span className="text-[#67e8f9]">Normalized SQL</span>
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
    <div className="relative flex h-full w-full flex-col justify-between bg-[#080d17] p-4 text-[#f1f5f9]">
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="flex items-center gap-1.5 text-[#38bdf8]">
          <Layers size={12} /> Student Directory
        </span>
        <span className="text-slate-400">React UI</span>
      </div>

      <div className="space-y-1.5">
        {rows.map((row) => (
          <div
            key={row.id}
            className="flex items-center justify-between rounded-md border border-white/8 bg-white/[0.03] px-2.5 py-1 font-mono text-[9.5px]"
          >
            <div className="flex items-center gap-2">
              <span className="text-[#60a5fa]">{row.id}</span>
              <span className="text-slate-200">{row.name}</span>
            </div>
            <span className="rounded bg-[#38bdf8]/15 px-1.5 py-0.5 text-[8.5px] text-[#67e8f9]">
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
    case 'edunity':
      return <EdunityVisual />
    case 'bank-api':
      return <BankApiVisual />
    case 'ecommerce':
      return <EcommerceVisual />
    case 'hotel-erd':
      return <HotelErdVisual />
    case 'student-ui':
      return <StudentUiVisual />
    default:
      return <BankApiVisual />
  }
}

export default ProjectVisual
