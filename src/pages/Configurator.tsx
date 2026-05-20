import { useState } from 'react'
import { Link } from 'react-router'
import { trpc } from '@/providers/trpc'
import { fallbackProducts } from '@/data/fallback'
import { SlidersHorizontal, ChevronDown, Home } from 'lucide-react'

export default function Configurator() {
  const { data: models } = trpc.configurator.getModels.useQuery()
  const [sortBy, setSortBy] = useState('best_selling')
  const [sortOpen, setSortOpen] = useState(false)

  const apiModels = models ?? []
  const fallbackModels = fallbackProducts.filter(p => p.modelType)
  const display = apiModels.length > 0 ? apiModels : fallbackModels
  const count = display.length
  const isLoading = false // Use fallback data immediately

  const sortOptions = [
    { value: 'best_selling', label: 'Best selling' },
    { value: 'price_asc', label: 'Price, low to high' },
    { value: 'price_desc', label: 'Price, high to low' },
    { value: 'alphabetical', label: 'Alphabetically, A-Z' },
  ]

  const sorted = [...display].sort((a, b) => {
    switch (sortBy) {
      case 'price_asc': return Number(a.basePrice) - Number(b.basePrice)
      case 'price_desc': return Number(b.basePrice) - Number(a.basePrice)
      case 'alphabetical': return a.name.localeCompare(b.name)
      default: return 0
    }
  })

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Banner */}
      <div className="relative w-full h-[200px] sm:h-[260px] md:h-[320px] overflow-hidden">
        <img src="/images/hero-configurator.jpg" alt="Configurator" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-6 md:p-8 max-w-[1400px] mx-auto w-full">
          <nav className="flex items-center gap-1.5 text-[11px] text-white/70 mb-3">
            <Link to="/" className="flex items-center hover:text-white transition-colors"><Home className="w-3 h-3" /></Link>
            <span>/</span>
            <span className="hover:text-white transition-colors">Collections</span>
            <span>/</span>
            <span className="text-white">Configurator</span>
          </nav>
          <h1 className="font-display font-light text-white text-3xl sm:text-4xl md:text-5xl tracking-tight">Configurator</h1>
        </div>
      </div>

      {/* Filter/Sort Bar */}
      <div className="border-b border-[#E5E7EB]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <button className="flex items-center gap-1.5 text-xs font-medium text-[#111827] border border-[#E5E7EB] rounded-full px-3 py-1.5 hover:border-[#D1D5DB] transition-colors">
            <SlidersHorizontal className="w-3.5 h-3.5" /> Show filters
          </button>
          <span className="text-xs text-[#6B7280]">{count} products</span>
          <div className="relative">
            <button onClick={() => setSortOpen(!sortOpen)} className="flex items-center gap-1.5 text-xs font-medium text-[#111827] border border-[#E5E7EB] rounded-full px-3 py-1.5 hover:border-[#D1D5DB] transition-colors">
              Sort by: {sortOptions.find(o => o.value === sortBy)?.label} <ChevronDown className="w-3 h-3" />
            </button>
            {sortOpen && (
              <div className="absolute top-full right-0 mt-1 bg-white border border-[#E5E7EB] rounded-xl shadow-lg py-1.5 w-48 z-10">
                {sortOptions.map((opt) => (
                  <button key={opt.value} onClick={() => { setSortBy(opt.value); setSortOpen(false) }} className={`block w-full text-left px-4 py-1.5 text-xs transition-colors ${sortBy === opt.value ? 'text-[#111827] font-medium bg-[#F9FAFB]' : 'text-[#6B7280] hover:text-[#111827] hover:bg-[#F9FAFB]'}`}>{opt.label}</button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6">
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-square bg-[#F3F4F6] rounded-xl" />
                <div className="mt-3 h-3 bg-[#F3F4F6] rounded w-3/4" />
                <div className="mt-1 h-3 bg-[#F3F4F6] rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {sorted.map((model) => (
              <Link key={model.id} to={`/configurator/${model.slug}`} className="group block">
                <div className="relative aspect-square rounded-xl overflow-hidden bg-[#F9FAFB]">
                  <img src={model.image || '/images/hero-watch.png'} alt={model.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 pointer-events-none">
                    <svg className="absolute top-2 left-2 w-6 h-6 text-[#111827]/10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                    <svg className="absolute top-2 right-2 w-6 h-6 text-[#111827]/10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M20 4v5h-.582m-15.356 2A8.001 8.001 0 0019.418 9m0 0H15M4 20v-5h.581m0 0a8.003 8.003 0 0115.357-2M4.581 15H9" /></svg>
                    <svg className="absolute bottom-2 left-2 w-6 h-6 text-[#111827]/10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M9 14L4 9l5-5M20 20v-7a4 4 0 00-4-4H4" /></svg>
                    <svg className="absolute bottom-2 right-2 w-6 h-6 text-[#111827]/10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M15 14l5-5-5-5M4 20v-7a4 4 0 014-4h12" /></svg>
                  </div>
                  {!model.inStock && (
                    <div className="absolute top-3 left-3 bg-[#111827] text-white text-[9px] font-medium uppercase tracking-wider px-2 py-0.5 rounded-sm">Sold out</div>
                  )}
                </div>
                <h3 className="mt-3 text-sm font-medium text-[#111827] group-hover:underline">{model.name}</h3>
                <p className="text-sm text-[#111827] mt-0.5">${Number(model.basePrice).toFixed(2)} <span className="text-[#9CA3AF] line-through text-xs ml-1">${(Number(model.basePrice) * 1.3).toFixed(2)}</span></p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
