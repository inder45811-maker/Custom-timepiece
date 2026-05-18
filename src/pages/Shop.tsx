import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router'
import { trpc } from '@/providers/trpc'
import { Star, SlidersHorizontal, X } from 'lucide-react'

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [sortBy, setSortBy] = useState<'newest' | 'price_asc' | 'price_desc' | 'rating'>('newest')
  const categoryFilter = searchParams.get('category') ?? undefined
  const bestsellerFilter = searchParams.get('bestseller') === 'true' ? true : undefined

  const { data: productsData, isLoading } = trpc.product.list.useQuery({
    categoryId: undefined,
    isBestseller: bestsellerFilter,
    sortBy,
    page: 1,
    limit: 24,
  })

  const { data: categories } = trpc.category.list.useQuery()
  const utils = trpc.useUtils()
  const addToCart = trpc.cart.add.useMutation({
    onSuccess: () => {
      utils.cart.getCount.invalidate()
      utils.cart.get.invalidate()
    },
  })

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [sortBy])

  const products = productsData?.products ?? []

  const handleCategoryClick = (slug: string) => {
    setSearchParams({ category: slug })
    setMobileFiltersOpen(false)
  }

  const handleClearFilters = () => {
    setSearchParams({})
    setMobileFiltersOpen(false)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-[#0B1426] py-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display font-semibold text-white" style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}>
            {bestsellerFilter ? 'Best Sellers' : categoryFilter ? categories?.find(c => c.slug === categoryFilter)?.name ?? 'Shop' : 'All Watches'}
          </h1>
          <p className="mt-2 text-[#94A3B8] font-body">
            {productsData?.totalCount ?? 0} products
          </p>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <aside className="hidden lg:block w-[260px] shrink-0">
            <div className="sticky top-[120px]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-body font-semibold text-[#0B1426] text-sm uppercase tracking-wider">Filters</h3>
                {categoryFilter && (
                  <button onClick={handleClearFilters} className="text-xs text-[#D4AF37] hover:underline">
                    Clear all
                  </button>
                )}
              </div>

              {/* Categories */}
              <div className="mb-6">
                <h4 className="text-xs font-body font-semibold text-[#94A3B8] uppercase tracking-wider mb-3">Collections</h4>
                <div className="space-y-1">
                  <button
                    onClick={handleClearFilters}
                    className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${!categoryFilter ? 'bg-[#D4AF37]/10 text-[#D4AF37] font-medium' : 'text-[#1E293B] hover:bg-[#F1F5F9]'}`}
                  >
                    All Watches
                  </button>
                  {categories?.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => handleCategoryClick(cat.slug)}
                      className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${categoryFilter === cat.slug ? 'bg-[#D4AF37]/10 text-[#D4AF37] font-medium' : 'text-[#1E293B] hover:bg-[#F1F5F9]'}`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort */}
              <div>
                <h4 className="text-xs font-body font-semibold text-[#94A3B8] uppercase tracking-wider mb-3">Sort By</h4>
                <div className="space-y-1">
                  {[
                    { value: 'newest' as const, label: 'Newest' },
                    { value: 'price_asc' as const, label: 'Price: Low to High' },
                    { value: 'price_desc' as const, label: 'Price: High to Low' },
                    { value: 'rating' as const, label: 'Best Rated' },
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setSortBy(option.value)}
                      className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${sortBy === option.value ? 'bg-[#D4AF37]/10 text-[#D4AF37] font-medium' : 'text-[#1E293B] hover:bg-[#F1F5F9]'}`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Mobile Filter Toggle */}
          <div className="lg:hidden mb-4 w-full">
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="flex items-center gap-2 px-4 py-2 border border-[#CBD5E1] rounded-lg text-sm font-medium text-[#0B1426]"
            >
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </button>
          </div>

          {/* Mobile Filters Sheet */}
          {mobileFiltersOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div className="absolute inset-0 bg-black/40" onClick={() => setMobileFiltersOpen(false)} />
              <div className="absolute right-0 top-0 bottom-0 w-[300px] bg-white p-6 overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-body font-semibold text-[#0B1426]">Filters</h3>
                  <button onClick={() => setMobileFiltersOpen(false)}>
                    <X className="w-5 h-5 text-[#94A3B8]" />
                  </button>
                </div>
                <div className="space-y-1">
                  <button onClick={handleClearFilters} className={`block w-full text-left px-3 py-2 rounded-lg text-sm ${!categoryFilter ? 'bg-[#D4AF37]/10 text-[#D4AF37]' : 'text-[#1E293B]'}`}>
                    All Watches
                  </button>
                  {categories?.map((cat) => (
                    <button key={cat.id} onClick={() => handleCategoryClick(cat.slug)} className={`block w-full text-left px-3 py-2 rounded-lg text-sm ${categoryFilter === cat.slug ? 'bg-[#D4AF37]/10 text-[#D4AF37]' : 'text-[#1E293B]'}`}>
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Product Grid */}
          <div className="flex-1">
            {isLoading ? (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="aspect-square bg-[#F1F5F9] rounded-xl" />
                    <div className="mt-3 h-4 bg-[#F1F5F9] rounded w-3/4" />
                    <div className="mt-2 h-3 bg-[#F1F5F9] rounded w-1/2" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {products.map((product) => (
                  <div key={product.id} className="group">
                    <Link to={`/product/${product.slug}`} className="block">
                      <div className="relative aspect-square rounded-xl overflow-hidden bg-[#F1F5F9]">
                        <img
                          src={product.image || '/images/hero-watch.png'}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        {!product.inStock && (
                          <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
                            <span className="bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full">Sold Out</span>
                          </div>
                        )}
                      </div>
                    </Link>
                    <div className="mt-4">
                      <Link to={`/product/${product.slug}`}>
                        <h3 className="font-body font-semibold text-[#0B1426] text-sm group-hover:text-[#D4AF37] transition-colors">
                          {product.name}
                        </h3>
                      </Link>
                      <div className="flex items-center gap-1 mt-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-3 h-3 ${i < Math.round(Number(product.rating)) ? 'text-[#D4AF37] fill-[#D4AF37]' : 'text-[#CBD5E1]'}`} />
                        ))}
                        <span className="text-xs text-[#94A3B8] ml-1">({product.reviewCount})</span>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="font-body font-bold text-[#0B1426]">${Number(product.basePrice).toFixed(2)} USD</span>
                        {product.salePrice && (
                          <span className="text-sm text-[#94A3B8] line-through">${Number(product.salePrice).toFixed(2)} USD</span>
                        )}
                      </div>
                      {product.inStock && (
                        <button
                          onClick={() => addToCart.mutate({ productId: product.id, configuration: {}, quantity: 1 })}
                          disabled={addToCart.isPending}
                          className="mt-3 w-full bg-[#0B1426] text-white font-body font-medium text-xs uppercase tracking-wider py-2.5 rounded-lg hover:bg-[#162544] transition-colors disabled:opacity-50"
                        >
                          {addToCart.isPending ? 'Adding...' : 'Add to Cart'}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
