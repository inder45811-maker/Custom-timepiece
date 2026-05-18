import { useParams } from 'react-router'
import { trpc } from '@/providers/trpc'
import { Star, ShoppingBag, Heart, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { data: product, isLoading } = trpc.product.getBySlug.useQuery(
    { slug: slug ?? '' },
    { enabled: !!slug }
  )
  const [activeTab, setActiveTab] = useState<'description' | 'specs'>('description')
  const utils = trpc.useUtils()
  const addToCart = trpc.cart.add.useMutation({
    onSuccess: () => {
      utils.cart.getCount.invalidate()
      utils.cart.get.invalidate()
    },
  })

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-display font-semibold text-[#0B1426]">Product not found</h2>
          <Link to="/shop" className="mt-4 text-[#D4AF37] hover:underline inline-block">Back to Shop</Link>
        </div>
      </div>
    )
  }

  const specs = product.specifications ? JSON.parse(product.specifications as string) : {}

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-[#F1F5F9] py-3">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
            <Link to="/" className="hover:text-[#0B1426]">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <Link to="/shop" className="hover:text-[#0B1426]">Shop</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#0B1426]">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-[55%_45%] gap-12">
          {/* Left: Image */}
          <div className="bg-[#F1F5F9] rounded-2xl p-8 flex items-center justify-center aspect-square">
            <img
              src={product.image || '/images/hero-watch.png'}
              alt={product.name}
              className="max-w-full max-h-full object-contain"
              style={{ filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.12))' }}
            />
          </div>

          {/* Right: Details */}
          <div>
            <h1 className="font-display font-semibold text-[#0B1426]" style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
              {product.name}
            </h1>
            <div className="flex items-center gap-2 mt-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-4 h-4 ${i < Math.round(Number(product.rating)) ? 'text-[#D4AF37] fill-[#D4AF37]' : 'text-[#CBD5E1]'}`} />
              ))}
              <span className="text-sm text-[#94A3B8]">({product.reviewCount} reviews)</span>
            </div>

            <div className="flex items-center gap-3 mt-5">
              <span className="font-body font-bold text-2xl text-[#0B1426]">
                ${Number(product.basePrice).toFixed(2)} USD
              </span>
              {product.salePrice && (
                <span className="text-lg text-[#94A3B8] line-through">
                  ${Number(product.salePrice).toFixed(2)} USD
                </span>
              )}
            </div>

            <div className="mt-4">
              {product.inStock ? (
                <span className="inline-flex items-center gap-1.5 text-sm text-emerald-600 font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" /> In Stock
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-sm text-red-500 font-medium">
                  <span className="w-2 h-2 rounded-full bg-red-500" /> Sold Out
                </span>
              )}
            </div>

            <p className="mt-6 text-[#1E293B] font-body text-sm leading-relaxed">
              {product.description || product.shortDescription}
            </p>

            <div className="flex gap-3 mt-8">
              {product.inStock && (
                <button
                  onClick={() => addToCart.mutate({ productId: product.id, configuration: {}, quantity: 1 })}
                  disabled={addToCart.isPending}
                  className="flex-1 flex items-center justify-center gap-2 bg-[#D4AF37] text-[#0B1426] font-body font-semibold text-sm uppercase tracking-wider py-4 rounded-lg hover:bg-[#E5C158] transition-colors disabled:opacity-50"
                >
                  <ShoppingBag className="w-4 h-4" />
                  {addToCart.isPending ? 'Adding...' : 'Add to Cart'}
                </button>
              )}
              <button className="flex items-center justify-center w-14 h-14 border border-[#CBD5E1] rounded-lg text-[#94A3B8] hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors">
                <Heart className="w-5 h-5" />
              </button>
            </div>

            {/* Tabs */}
            <div className="mt-10 border-b border-[#CBD5E1]/50">
              <div className="flex gap-6">
                <button
                  onClick={() => setActiveTab('description')}
                  className={`pb-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'description' ? 'text-[#0B1426] border-[#D4AF37]' : 'text-[#94A3B8] border-transparent hover:text-[#0B1426]'}`}
                >
                  Description
                </button>
                <button
                  onClick={() => setActiveTab('specs')}
                  className={`pb-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'specs' ? 'text-[#0B1426] border-[#D4AF37]' : 'text-[#94A3B8] border-transparent hover:text-[#0B1426]'}`}
                >
                  Specifications
                </button>
              </div>
            </div>
            <div className="mt-4">
              {activeTab === 'description' ? (
                <p className="text-[#1E293B] font-body text-sm leading-relaxed">
                  {product.description || 'No description available.'}
                </p>
              ) : (
                <div className="space-y-2">
                  {Object.entries(specs).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-2 border-b border-[#CBD5E1]/30">
                      <span className="text-[#94A3B8] text-sm capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                      <span className="text-[#0B1426] text-sm font-medium">{String(value)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
