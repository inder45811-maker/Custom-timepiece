import { Link, useNavigate } from 'react-router'
import { trpc } from '@/providers/trpc'
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react'

export default function Cart() {
  const { data: cartItems, isLoading } = trpc.cart.get.useQuery()
  const utils = trpc.useUtils()
  const navigate = useNavigate()
  const updateQty = trpc.cart.updateQuantity.useMutation({
    onSuccess: () => { utils.cart.get.invalidate(); utils.cart.getCount.invalidate() },
  })
  const remove = trpc.cart.remove.useMutation({
    onSuccess: () => { utils.cart.get.invalidate(); utils.cart.getCount.invalidate() },
  })

  const items = cartItems ?? []
  const subtotal = items.reduce((s, item) => s + Number(item.unitPrice) * (item.quantity ?? 1), 0)
  const shipping = subtotal > 200 ? 0 : 15
  const total = subtotal + shipping

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#1E293B] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="w-12 h-12 text-[#E5E7EB] mx-auto mb-4" />
          <h2 className="font-body font-semibold text-[#1E293B] text-lg mb-2">Your cart is empty</h2>
          <p className="text-[#9CA3AF] text-sm mb-6">Looks like you have not added any watches yet.</p>
          <Link to="/shop" className="inline-flex items-center gap-2 bg-[#1E293B] text-white font-body font-medium text-[11px] uppercase tracking-wider px-8 py-3.5 rounded-full hover:bg-[#334155] transition-colors">
            Start Shopping <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[960px] mx-auto px-4 py-10">
        <h1 className="font-display font-semibold text-[#1E293B] text-xl mb-6">Shopping Cart</h1>

        {/* Cart Items */}
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className="flex gap-4 items-start py-4 border-b border-[#E5E7EB]">
              <div className="w-20 h-20 rounded-lg bg-[#F9FAFB] overflow-hidden shrink-0">
                <img src={item.product?.image || '/images/hero-watch.png'} alt={item.product?.name ?? ''} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-body font-medium text-[#1E293B] text-sm">{item.product?.name}</h3>
                {(() => {
                  const config = item.configuration as Record<string, string> | null
                  if (!config || Object.keys(config).length === 0) return null
                  return <p className="text-[#9CA3AF] text-[10px] mt-0.5">{Object.entries(config).map(([k, v]) => `${k}: ${v}`).join(', ')}</p>
                })()}
                <p className="text-[#1E293B] font-body font-medium text-sm mt-1">${Number(item.unitPrice).toFixed(2)} USD</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button onClick={() => updateQty.mutate({ cartItemId: item.id, quantity: (item.quantity ?? 1) - 1 })} className="w-7 h-7 flex items-center justify-center border border-[#E5E7EB] rounded-full hover:bg-[#F9FAFB]">
                  <Minus className="w-3 h-3" />
                </button>
                <span className="w-6 text-center font-body text-sm">{item.quantity ?? 1}</span>
                <button onClick={() => updateQty.mutate({ cartItemId: item.id, quantity: (item.quantity ?? 1) + 1 })} className="w-7 h-7 flex items-center justify-center border border-[#E5E7EB] rounded-full hover:bg-[#F9FAFB]">
                  <Plus className="w-3 h-3" />
                </button>
              </div>
              <p className="font-body font-medium text-sm text-[#1E293B] shrink-0 w-24 text-right">
                ${(Number(item.unitPrice) * (item.quantity ?? 1)).toFixed(2)} USD
              </p>
              <button onClick={() => remove.mutate({ cartItemId: item.id })} className="text-[#9CA3AF] hover:text-red-500 transition-colors shrink-0">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="mt-8 max-w-sm ml-auto">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-[#6B7280]">Subtotal</span><span className="font-medium text-[#1E293B]">${subtotal.toFixed(2)} USD</span></div>
            <div className="flex justify-between"><span className="text-[#6B7280]">Shipping</span><span className="font-medium text-[#1E293B]">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)} USD`}</span></div>
            <div className="border-t border-[#E5E7EB] pt-2 flex justify-between">
              <span className="font-semibold text-[#1E293B]">Total</span>
              <span className="font-bold text-lg text-[#1E293B]">${total.toFixed(2)} USD</span>
            </div>
          </div>
          {subtotal < 200 && <p className="text-[10px] text-[#9CA3AF] mt-2">Add ${(200 - subtotal).toFixed(2)} more for free shipping!</p>}
          <button
            onClick={() => navigate('/checkout')}
            className="mt-4 w-full bg-[#1E293B] text-white font-body font-medium text-[11px] uppercase tracking-wider py-3.5 rounded-full hover:bg-[#334155] transition-colors"
          >
            Proceed to Checkout
          </button>
          <Link to="/shop" className="block text-center mt-2 text-xs text-[#6B7280] hover:text-[#1E293B]">Continue Shopping</Link>
        </div>
      </div>
    </div>
  )
}
