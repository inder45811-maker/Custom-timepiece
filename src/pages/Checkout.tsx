import { useState } from 'react'
import { useNavigate } from 'react-router'
import { trpc } from '@/providers/trpc'
import { ArrowLeft, CreditCard, Truck } from 'lucide-react'

export default function Checkout() {
  const navigate = useNavigate()
  const { data: cartItems } = trpc.cart.get.useQuery()
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    address1: '',
    address2: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'US',
    phone: '',
    notes: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const utils = trpc.useUtils()
  const createOrder = trpc.order.create.useMutation({
    onSuccess: (data) => {
      utils.cart.get.invalidate()
      utils.cart.getCount.invalidate()
      navigate(`/order-success?order=${data.orderNumber}`)
    },
  })

  const items = cartItems ?? []
  const subtotal = items.reduce((sum, item) => sum + Number(item.unitPrice) * (item.quantity ?? 1), 0)
  const shipping = subtotal > 200 ? 0 : 15
  const total = subtotal + shipping

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.fullName.trim()) newErrors.fullName = 'Required'
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Valid email required'
    if (!formData.address1.trim()) newErrors.address1 = 'Required'
    if (!formData.city.trim()) newErrors.city = 'Required'
    if (!formData.state.trim()) newErrors.state = 'Required'
    if (!formData.postalCode.trim()) newErrors.postalCode = 'Required'
    if (!formData.phone.trim()) newErrors.phone = 'Required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    createOrder.mutate({
      shippingAddress: {
        fullName: formData.fullName,
        address1: formData.address1,
        address2: formData.address2 || undefined,
        city: formData.city,
        state: formData.state,
        postalCode: formData.postalCode,
        country: formData.country,
        phone: formData.phone,
      },
      email: formData.email,
      notes: formData.notes || undefined,
    })
  }

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => { const n = { ...prev }; delete n[field]; return n })
    }
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-display font-semibold text-[#0B1426] text-xl mb-2">Your cart is empty</h2>
          <button onClick={() => navigate('/shop')} className="mt-4 text-[#D4AF37] hover:underline">
            Start Shopping
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => navigate('/cart')}
          className="flex items-center gap-2 text-[#94A3B8] hover:text-[#0B1426] transition-colors text-sm mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Cart
        </button>

        <div className="grid lg:grid-cols-[1fr_400px] gap-12">
          {/* Left: Form */}
          <div>
            <h1 className="font-display font-semibold text-[#0B1426] text-2xl mb-6">Checkout</h1>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Contact */}
              <div className="bg-[#F1F5F9] rounded-xl p-6">
                <h3 className="font-body font-semibold text-[#0B1426] text-sm mb-4 flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-[#D4AF37]" /> Contact Information
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[#94A3B8] mb-1">Email *</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={e => handleChange('email', e.target.value)}
                      className={`w-full bg-white border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors ${errors.email ? 'border-red-400' : 'border-[#CBD5E1]'}`}
                      placeholder="you@example.com"
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-xs text-[#94A3B8] mb-1">Full Name *</label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={e => handleChange('fullName', e.target.value)}
                      className={`w-full bg-white border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors ${errors.fullName ? 'border-red-400' : 'border-[#CBD5E1]'}`}
                      placeholder="John Doe"
                    />
                    {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                  </div>
                </div>
              </div>

              {/* Shipping */}
              <div className="bg-[#F1F5F9] rounded-xl p-6">
                <h3 className="font-body font-semibold text-[#0B1426] text-sm mb-4 flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#D4AF37]" /> Shipping Address
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs text-[#94A3B8] mb-1">Address Line 1 *</label>
                    <input
                      type="text"
                      value={formData.address1}
                      onChange={e => handleChange('address1', e.target.value)}
                      className={`w-full bg-white border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors ${errors.address1 ? 'border-red-400' : 'border-[#CBD5E1]'}`}
                      placeholder="123 Main St"
                    />
                    {errors.address1 && <p className="text-red-500 text-xs mt-1">{errors.address1}</p>}
                  </div>
                  <div>
                    <label className="block text-xs text-[#94A3B8] mb-1">Address Line 2</label>
                    <input
                      type="text"
                      value={formData.address2}
                      onChange={e => handleChange('address2', e.target.value)}
                      className="w-full bg-white border border-[#CBD5E1] rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
                      placeholder="Apt, Suite, etc. (optional)"
                    />
                  </div>
                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs text-[#94A3B8] mb-1">City *</label>
                      <input
                        type="text"
                        value={formData.city}
                        onChange={e => handleChange('city', e.target.value)}
                        className={`w-full bg-white border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors ${errors.city ? 'border-red-400' : 'border-[#CBD5E1]'}`}
                      />
                      {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                    </div>
                    <div>
                      <label className="block text-xs text-[#94A3B8] mb-1">State/Province *</label>
                      <input
                        type="text"
                        value={formData.state}
                        onChange={e => handleChange('state', e.target.value)}
                        className={`w-full bg-white border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors ${errors.state ? 'border-red-400' : 'border-[#CBD5E1]'}`}
                      />
                      {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state}</p>}
                    </div>
                    <div>
                      <label className="block text-xs text-[#94A3B8] mb-1">Postal Code *</label>
                      <input
                        type="text"
                        value={formData.postalCode}
                        onChange={e => handleChange('postalCode', e.target.value)}
                        className={`w-full bg-white border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors ${errors.postalCode ? 'border-red-400' : 'border-[#CBD5E1]'}`}
                      />
                      {errors.postalCode && <p className="text-red-500 text-xs mt-1">{errors.postalCode}</p>}
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-[#94A3B8] mb-1">Country</label>
                      <select
                        value={formData.country}
                        onChange={e => handleChange('country', e.target.value)}
                        className="w-full bg-white border border-[#CBD5E1] rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
                      >
                        <option value="US">United States</option>
                        <option value="UK">United Kingdom</option>
                        <option value="CA">Canada</option>
                        <option value="AU">Australia</option>
                        <option value="DE">Germany</option>
                        <option value="FR">France</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-[#94A3B8] mb-1">Phone *</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={e => handleChange('phone', e.target.value)}
                        className={`w-full bg-white border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors ${errors.phone ? 'border-red-400' : 'border-[#CBD5E1]'}`}
                        placeholder="+1 234 567 8900"
                      />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div className="bg-[#F1F5F9] rounded-xl p-6">
                <h3 className="font-body font-semibold text-[#0B1426] text-sm mb-4">Order Notes (optional)</h3>
                <textarea
                  value={formData.notes}
                  onChange={e => handleChange('notes', e.target.value)}
                  className="w-full bg-white border border-[#CBD5E1] rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors resize-none h-20"
                  placeholder="Any special requests..."
                />
              </div>

              <button
                type="submit"
                disabled={createOrder.isPending}
                className="w-full flex items-center justify-center gap-2 bg-[#D4AF37] text-[#0B1426] font-body font-semibold text-sm uppercase tracking-wider py-4 rounded-lg hover:bg-[#E5C158] transition-colors disabled:opacity-50"
              >
                {createOrder.isPending ? 'Processing...' : 'Place Order'}
              </button>
            </form>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:sticky lg:top-[120px] lg:self-start">
            <div className="bg-[#F1F5F9] rounded-xl p-6">
              <h3 className="font-body font-semibold text-[#0B1426] mb-4">Order Summary</h3>
              <div className="space-y-3 mb-4">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="w-14 h-14 rounded-lg bg-white overflow-hidden shrink-0">
                      <img
                        src={item.product?.image || '/images/hero-watch.png'}
                        alt={item.product?.name ?? ''}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#0B1426] truncate">{item.product?.name}</p>
                      <p className="text-xs text-[#94A3B8]">Qty: {item.quantity ?? 1}</p>
                      <p className="text-sm font-semibold text-[#0B1426]">
                        ${(Number(item.unitPrice) * (item.quantity ?? 1)).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-[#CBD5E1]/50 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-[#94A3B8]">Subtotal</span>
                  <span className="text-[#0B1426] font-medium">${subtotal.toFixed(2)} USD</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#94A3B8]">Shipping</span>
                  <span className="text-[#0B1426] font-medium">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)} USD`}</span>
                </div>
                <div className="border-t border-[#CBD5E1]/50 pt-2 flex justify-between">
                  <span className="font-body font-semibold text-[#0B1426]">Total</span>
                  <span className="font-body font-bold text-lg text-[#0B1426]">${total.toFixed(2)} USD</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
