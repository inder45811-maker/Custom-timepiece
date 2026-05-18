import { Link, useNavigate } from 'react-router'
import { trpc } from '@/providers/trpc'
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react'

export default function Cart() {
  const { data: cartItems, isLoading } = trpc.cart.get.useQuery()
  const utils = trpc.useUtils()
  const navigate = useNavigate()
  const updateQuantity = trpc.cart.updateQuantity.useMutation({
    onSuccess: () => {
      utils.cart.get.invalidate()
      utils.cart.getCount.invalidate()
    },
  })
  const removeItem = trpc.cart.remove.useMutation({
    onSuccess: () => {
      utils.cart.get.invalidate()
      utils.cart.getCount.invalidate()
    },
  })

  const items = cartItems ?? []
  const subtotal = items.reduce((sum, item) => {
    const price = Number(item.unitPrice) * (item.quantity ?? 1)
    return sum + price
  }, 0)
  const shipping = subtotal > 200 ? 0 : 15
  const total = subtotal + shipping

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="w-16 h-16 text-[#CBD5E1] mx-auto mb-4" />
          <h2 className="font-display font-semibold text-[#0B1426] text-xl mb-2">Your cart is empty</h2>
          <p className="text-[#94A3B8] font-body mb-6">Looks like you have not added any watches yet.</p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-[#D4AF37] text-[#0B1426] font-body font-semibold text-sm uppercase tracking-wider px-6 py-3 rounded-lg hover:bg-[#E5C158] transition-colors"
          >
            Start Shopping <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F1F5F9]">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-display font-semibold text-[#0B1426] text-2xl mb-8">Shopping Cart</h1>

        {/* Cart Items */}
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.id} className="bg-white rounded-xl p-4 flex gap-4 items-center">
              <div className="w-20 h-20 rounded-lg bg-[#F1F5F9] overflow-hidden shrink-0">
                <img
                  src={item.product?.image || '/images/hero-watch.png'}
                  alt={item.product?.name ?? 'Watch'}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-body font-semibold text-[#0B1426] text-sm truncate">
                  {item.product?.name ?? 'Watch'}
                </h3>
                {(() => {
                  const config = item.configuration as Record<string, string> | null;
                  if (!config || Object.keys(config).length === 0) return null;
                  return (
                    <p className="text-[#94A3B8] text-xs mt-0.5">
                      {Object.entries(config).map(([k, v]) => `${k}: ${v}`).join(', ')}
                    </p>
                  );
                })()}
                <p className="text-[#0B1426] font-body font-bold text-sm mt-1">
                  ${Number(item.unitPrice).toFixed(2)} USD
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity.mutate({ cartItemId: item.id, quantity: (item.quantity ?? 1) - 1 })}
                  className="w-8 h-8 flex items-center justify-center border border-[#CBD5E1] rounded-lg hover:bg-[#F1F5F9] transition-colors"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="w-8 text-center font-body font-semibold text-sm">{item.quantity ?? 1}</span>
                <button
                  onClick={() => updateQuantity.mutate({ cartItemId: item.id, quantity: (item.quantity ?? 1) + 1 })}
                  className="w-8 h-8 flex items-center justify-center border border-[#CBD5E1] rounded-lg hover:bg-[#F1F5F9] transition-colors"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
              <button
                onClick={() => removeItem.mutate({ cartItemId: item.id })}
                className="w-8 h-8 flex items-center justify-center text-[#94A3B8] hover:text-red-500 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="mt-8 bg-white rounded-xl p-6">
          <h3 className="font-body font-semibold text-[#0B1426] mb-4">Order Summary</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-[#94A3B8]">Subtotal</span>
              <span className="text-[#0B1426] font-medium">${subtotal.toFixed(2)} USD</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-[#94A3B8]">Shipping</span>
              <span className="text-[#0B1426] font-medium">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)} USD`}</span>
            </div>
            <div className="border-t border-[#CBD5E1]/50 pt-2 mt-2">
              <div className="flex justify-between">
                <span className="font-body font-semibold text-[#0B1426]">Total</span>
                <span className="font-body font-bold text-lg text-[#0B1426]">${total.toFixed(2)} USD</span>
              </div>
            </div>
          </div>
          {subtotal < 200 && (
            <p className="text-xs text-[#94A3B8] mt-2">Add ${(200 - subtotal).toFixed(2)} more for free shipping!</p>
          )}
          <button
            onClick={() => navigate('/checkout')}
            className="mt-6 w-full flex items-center justify-center gap-2 bg-[#D4AF37] text-[#0B1426] font-body font-semibold text-sm uppercase tracking-wider py-4 rounded-lg hover:bg-[#E5C158] transition-colors"
          >
            Proceed to Checkout <ArrowRight className="w-4 h-4" />
          </button>
          <Link to="/shop" className="block text-center mt-3 text-sm text-[#94A3B8] hover:text-[#D4AF37] transition-colors">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}
