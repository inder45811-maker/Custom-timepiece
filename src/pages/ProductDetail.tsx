import { useParams } from 'react-router'
import { trpc } from '@/providers/trpc'
import { Star, ShoppingBag, Heart, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { data: product, isLoading } = trpc.product.getBySlug.useQuery({ slug: slug ?? '' }, { enabled: !!slug })
  const [tab, setTab] = useState<'desc' | 'specs'>('desc')
  const utils = trpc.useUtils()
  const addToCart = trpc.cart.add.useMutation({
    onSuccess: () => { utils.cart.getCount.invalidate(); utils.cart.get.invalidate() },
  })

  if (isLoading) return <div className="min-h-[60vh] flex items-center justify-center"><div className="w-8 h-8 border-2 border-[#1E293B] border-t-transparent rounded-full animate-spin" /></div>
  if (!product) return <div className="min-h-[60vh] flex items-center justify-center text-center"><h2 className="text-lg font-semibold">Product not found</h2><Link to="/shop" className="text-sm text-[#6B7280]">Back</Link></div>

  const specs = product.specifications ? JSON.parse(product.specifications as string) : {}

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="border-b border-[#E5E7EB] py-2.5">
        <div className="max-w-[1100px] mx-auto px-4 flex items-center gap-1.5 text-[10px] text-[#9CA3AF]">
          <Link to="/" className="hover:text-[#1E293B]">Home</Link>
          <ChevronRight className="w-2.5 h-2.5" />
          <Link to="/shop" className="hover:text-[#1E293B]">Shop</Link>
          <ChevronRight className="w-2.5 h-2.5" />
          <span className="text-[#1E293B]">{product.name}</span>
        </div>
      </div>

      <div className="max-w-[1100px] mx-auto px-4 py-10">
        <div className="grid lg:grid-cols-[55%_45%] gap-10">
          {/* Image */}
          <div className="bg-[#F9FAFB] rounded-xl p-8 flex items-center justify-center aspect-square">
            <img src={product.image || '/images/hero-watch.png'} alt={product.name} className="max-w-full max-h-full object-contain" style={{ filter: 'drop-shadow(0 12px 30px rgba(0,0,0,0.08))' }} />
          </div>

          {/* Details */}
          <div>
            <h1 className="font-display font-semibold text-[#1E293B]" style={{ fontSize: 'clamp(20px, 2.5vw, 28px)' }}>{product.name}</h1>
            <div className="flex items-center gap-1.5 mt-2">
              {[...Array(5)].map((_, i) => <Star key={i} className={`w-3.5 h-3.5 ${i < Math.round(Number(product.rating)) ? 'text-[#1E293B] fill-[#1E293B]' : 'text-[#E5E7EB]'}`} />)}
              <span className="text-xs text-[#9CA3AF]">({product.reviewCount})</span>
            </div>
            <div className="flex items-center gap-2 mt-3">
              <span className="font-body font-bold text-xl text-[#1E293B]">${Number(product.basePrice).toFixed(2)} USD</span>
              {product.salePrice && <span className="text-sm text-[#9CA3AF] line-through">${Number(product.salePrice).toFixed(2)} USD</span>}
            </div>
            <div className="mt-3">
              {product.inStock
                ? <span className="inline-flex items-center gap-1 text-xs text-[#16A34A]"><span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" /> In Stock</span>
                : <span className="inline-flex items-center gap-1 text-xs text-red-500"><span className="w-1.5 h-1.5 rounded-full bg-red-500" /> Sold Out</span>
              }
            </div>
            <p className="mt-5 text-xs text-[#1E293B] leading-relaxed">{product.description || product.shortDescription}</p>
            <div className="flex gap-2 mt-6">
              {product.inStock && (
                <button onClick={() => addToCart.mutate({ productId: product.id, configuration: {}, quantity: 1 })} disabled={addToCart.isPending}
                  className="flex-1 flex items-center justify-center gap-2 bg-[#1E293B] text-white font-medium text-[11px] uppercase tracking-wider py-3.5 rounded-full hover:bg-[#334155] transition-colors disabled:opacity-50">
                  <ShoppingBag className="w-3.5 h-3.5" /> {addToCart.isPending ? 'Adding...' : 'Add to Cart'}
                </button>
              )}
              <button className="w-12 h-12 flex items-center justify-center border border-[#E5E7EB] rounded-full text-[#9CA3AF] hover:text-[#1E293B] hover:border-[#1E293B] transition-colors">
                <Heart className="w-4 h-4" />
              </button>
            </div>
            {/* Tabs */}
            <div className="mt-8 border-b border-[#E5E7EB]">
              <div className="flex gap-6">
                <button onClick={() => setTab('desc')} className={`pb-3 text-xs font-medium border-b-2 transition-colors ${tab === 'desc' ? 'text-[#1E293B] border-[#1E293B]' : 'text-[#9CA3AF] border-transparent'}`}>Description</button>
                <button onClick={() => setTab('specs')} className={`pb-3 text-xs font-medium border-b-2 transition-colors ${tab === 'specs' ? 'text-[#1E293B] border-[#1E293B]' : 'text-[#9CA3AF] border-transparent'}`}>Specifications</button>
              </div>
            </div>
            <div className="mt-4">
              {tab === 'desc' ? <p className="text-xs text-[#1E293B] leading-relaxed">{product.description || 'No description available.'}</p>
                : <div className="space-y-1">{Object.entries(specs).map(([key, value]) => <div key={key} className="flex justify-between py-1.5 border-b border-[#E5E7EB]/50 text-xs"><span className="text-[#9CA3AF] capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span><span className="text-[#1E293B] font-medium">{String(value)}</span></div>)}</div>
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
