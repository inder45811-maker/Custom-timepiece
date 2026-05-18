import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import { trpc } from '@/providers/trpc'
import { Star, ChevronDown } from 'lucide-react'

export default function Shop() {
  const [sortBy, setSortBy] = useState<'alphabetically' | 'best_selling' | 'price_asc' | 'price_desc' | 'date_asc' | 'date_desc'>('alphabetically')
  const [availabilityOpen, setAvailabilityOpen] = useState(false)
  const [sortOpen, setSortOpen] = useState(false)

  const { data: productsData, isLoading } = trpc.product.list.useQuery({
    sortBy: sortBy === 'price_asc' ? 'price_asc' : sortBy === 'price_desc' ? 'price_desc' : sortBy === 'best_selling' ? 'rating' : 'newest',
    page: 1,
    limit: 48,
  })
  const utils = trpc.useUtils()
  const addToCart = trpc.cart.add.useMutation({
    onSuccess: () => { utils.cart.getCount.invalidate(); utils.cart.get.invalidate() },
  })

  useEffect(() => { window.scrollTo(0, 0) }, [sortBy])

  const products = productsData?.products ?? []

  return (
    <div className="min-h-screen bg-white">
      {/* Filters Bar */}
      <div className="border-b border-[#E5E7EB]">
        <div className="max-w-[1400px] mx-auto px-4 flex items-center justify-between py-4">
          <div className="flex items-center gap-4">
            {/* Availability Filter */}
            <div className="relative">
              <button
                onClick={() => setAvailabilityOpen(!availabilityOpen)}
                className="flex items-center gap-1.5 text-xs font-body text-[#1E293B] hover:text-black"
              >
                Availability <ChevronDown className="w-3 h-3" />
              </button>
              {availabilityOpen && (
                <div className="absolute top-full left-0 mt-1 bg-white border border-[#E5E7EB] rounded-lg shadow-lg py-2 w-44 z-10">
                  <button className="block w-full text-left px-4 py-1.5 text-xs text-[#6B7280] hover:text-[#1E293B] hover:bg-[#F9FAFB]">Clear</button>
                  <label className="flex items-center gap-2 px-4 py-1.5 text-xs text-[#1E293B] cursor-pointer hover:bg-[#F9FAFB]">
                    <input type="checkbox" className="rounded border-[#CBD5E1]" /> In stock
                  </label>
                  <label className="flex items-center gap-2 px-4 py-1.5 text-xs text-[#1E293B] cursor-pointer hover:bg-[#F9FAFB]">
                    <input type="checkbox" className="rounded border-[#CBD5E1]" /> Out of stock
                  </label>
                </div>
              )}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-[#6B7280] font-body">{productsData?.totalCount ?? 0} items</span>
            {/* Sort */}
            <div className="relative">
              <button
                onClick={() => setSortOpen(!sortOpen)}
                className="flex items-center gap-1.5 text-xs font-body text-[#1E293B] hover:text-black"
              >
                Sort <ChevronDown className="w-3 h-3" />
              </button>
              {sortOpen && (
                <div className="absolute top-full right-0 mt-1 bg-white border border-[#E5E7EB] rounded-lg shadow-lg py-2 w-48 z-10">
                  {[
                    { value: 'alphabetically' as const, label: 'Alphabetically, A-Z' },
                    { value: 'best_selling' as const, label: 'Best selling' },
                    { value: 'price_asc' as const, label: 'Price, low to high' },
                    { value: 'price_desc' as const, label: 'Price, high to low' },
                    { value: 'date_desc' as const, label: 'Date, new to old' },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => { setSortBy(opt.value); setSortOpen(false) }}
                      className={`block w-full text-left px-4 py-1.5 text-xs transition-colors ${sortBy === opt.value ? 'text-[#1E293B] font-medium bg-[#F9FAFB]' : 'text-[#6B7280] hover:text-[#1E293B] hover:bg-[#F9FAFB]'}`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-[1400px] mx-auto px-4 py-8">
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-square bg-[#F3F4F6] rounded-lg" />
                <div className="mt-2 h-3 bg-[#F3F4F6] rounded w-3/4" />
                <div className="mt-1 h-3 bg-[#F3F4F6] rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {products.map((product) => (
              <div key={product.id} className="group">
                <Link to={`/product/${product.slug}`} className="block relative">
                  <div className="aspect-square rounded-lg overflow-hidden bg-[#F9FAFB] relative">
                    <img
                      src={product.image || '/images/hero-watch.png'}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Slideshow rotation arrows */}
                    <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                      <svg className="absolute top-3 left-3 w-5 h-5 text-[#1E293B]/30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M9 14L4 9l5-5" />
                        <path d="M20 20v-7a4 4 0 00-4-4H4" />
                      </svg>
                      <svg className="absolute top-3 right-3 w-5 h-5 text-[#1E293B]/30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M15 14l5-5-5-5" />
                        <path d="M4 20v-7a4 4 0 014-4h12" />
                      </svg>
                      <svg className="absolute bottom-3 left-3 w-5 h-5 text-[#1E293B]/30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M9 18l-5-5 5-5" />
                        <path d="M20 12H8" />
                      </svg>
                      <svg className="absolute bottom-3 right-3 w-5 h-5 text-[#1E293B]/30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M15 18l5-5-5-5" />
                        <path d="M4 12h12" />
                      </svg>
                    </div>
                    {/* Sold out badge */}
                    {!product.inStock && (
                      <div className="absolute top-3 left-3">
                        <span className="bg-[#1E293B] text-white text-[9px] font-medium uppercase tracking-wider px-2 py-1 rounded-sm">Sold out</span>
                      </div>
                    )}
                  </div>
                </Link>
                <div className="mt-3">
                  <Link to={`/product/${product.slug}`}>
                    <h3 className="font-body font-medium text-[#1E293B] text-xs leading-snug group-hover:underline">{product.name}</h3>
                  </Link>
                  {/* Star rating */}
                  <div className="flex items-center gap-0.5 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-2.5 h-2.5 ${i < Math.round(Number(product.rating)) ? 'text-[#1E293B] fill-[#1E293B]' : 'text-[#E5E7EB]'}`} />
                    ))}
                    <span className="text-[9px] text-[#9CA3AF] ml-0.5">({product.reviewCount})</span>
                  </div>
                  {/* Price */}
                  <div className="mt-1">
                    {product.salePrice ? (
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs font-body text-[#1E293B]">${Number(product.basePrice).toFixed(2)} USD</span>
                        <span className="text-[10px] text-[#9CA3AF] line-through">${Number(product.salePrice).toFixed(2)} USD</span>
                      </div>
                    ) : (
                      <span className="text-xs font-body text-[#1E293B]">${Number(product.basePrice).toFixed(2)} USD</span>
                    )}
                  </div>
                  {/* Add to cart on hover */}
                  {product.inStock && (
                    <button
                      onClick={() => addToCart.mutate({ productId: product.id, configuration: {}, quantity: 1 })}
                      disabled={addToCart.isPending}
                      className="mt-2 w-full bg-[#1E293B] text-white font-body font-medium text-[9px] uppercase tracking-wider py-2 rounded-full hover:bg-[#334155] transition-all opacity-0 group-hover:opacity-100"
                    >
                      {addToCart.isPending ? 'Adding...' : 'Add to cart'}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
