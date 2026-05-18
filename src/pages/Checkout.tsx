import { useState } from 'react'
import { useNavigate } from 'react-router'
import { trpc } from '@/providers/trpc'
import { ArrowLeft, CreditCard, Truck } from 'lucide-react'

export default function Checkout() {
  const navigate = useNavigate()
  const { data: cartItems } = trpc.cart.get.useQuery()
  const [form, setForm] = useState({ fullName: '', email: '', address1: '', address2: '', city: '', state: '', postalCode: '', country: 'US', phone: '', notes: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const utils = trpc.useUtils()
  const createOrder = trpc.order.create.useMutation({
    onSuccess: (data) => { utils.cart.get.invalidate(); navigate(`/order-success?order=${data.orderNumber}`) },
  })

  const items = cartItems ?? []
  const subtotal = items.reduce((s, i) => s + Number(i.unitPrice) * (i.quantity ?? 1), 0)
  const shipping = subtotal > 200 ? 0 : 15
  const total = subtotal + shipping

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.fullName.trim()) e.fullName = 'Required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    if (!form.address1.trim()) e.address1 = 'Required'
    if (!form.city.trim()) e.city = 'Required'
    if (!form.state.trim()) e.state = 'Required'
    if (!form.postalCode.trim()) e.postalCode = 'Required'
    if (!form.phone.trim()) e.phone = 'Required'
    setErrors(e)
    return !Object.keys(e).length
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    createOrder.mutate({
      shippingAddress: { fullName: form.fullName, address1: form.address1, address2: form.address2 || undefined, city: form.city, state: form.state, postalCode: form.postalCode, country: form.country, phone: form.phone },
      email: form.email,
      notes: form.notes || undefined,
    })
  }

  const change = (f: string, v: string) => { setForm(p => ({ ...p, [f]: v })); if (errors[f]) setErrors(p => { const n = { ...p }; delete n[f]; return n }) }

  if (items.length === 0) return <div className="min-h-[60vh] flex items-center justify-center"><div className="text-center"><h2 className="text-lg font-semibold">Cart is empty</h2><button onClick={() => navigate('/shop')} className="mt-3 text-sm text-[#6B7280]">Shop</button></div></div>

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1100px] mx-auto px-4 py-8">
        <button onClick={() => navigate('/cart')} className="flex items-center gap-2 text-xs text-[#6B7280] hover:text-[#1E293B] mb-6"><ArrowLeft className="w-3 h-3" /> Back to Cart</button>
        <div className="grid lg:grid-cols-[1fr_360px] gap-12">
          <div>
            <h1 className="font-display font-semibold text-[#1E293B] text-xl mb-6">Checkout</h1>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="border border-[#E5E7EB] rounded-xl p-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1E293B] mb-4 flex items-center gap-2"><CreditCard className="w-3.5 h-3.5" /> Contact</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div><input type="email" value={form.email} onChange={e => change('email', e.target.value)} placeholder="Email" className={`w-full border rounded-lg px-3 py-2.5 text-xs focus:outline-none focus:border-[#1E293B] ${errors.email ? 'border-red-400' : 'border-[#E5E7EB]'}`} /></div>
                  <div><input type="text" value={form.fullName} onChange={e => change('fullName', e.target.value)} placeholder="Full Name" className={`w-full border rounded-lg px-3 py-2.5 text-xs focus:outline-none focus:border-[#1E293B] ${errors.fullName ? 'border-red-400' : 'border-[#E5E7EB]'}`} /></div>
                </div>
              </div>
              <div className="border border-[#E5E7EB] rounded-xl p-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1E293B] mb-4 flex items-center gap-2"><Truck className="w-3.5 h-3.5" /> Shipping</h3>
                <div className="space-y-3">
                  <div><input type="text" value={form.address1} onChange={e => change('address1', e.target.value)} placeholder="Address" className={`w-full border rounded-lg px-3 py-2.5 text-xs focus:outline-none focus:border-[#1E293B] ${errors.address1 ? 'border-red-400' : 'border-[#E5E7EB]'}`} /></div>
                  <div><input type="text" value={form.address2} onChange={e => change('address2', e.target.value)} placeholder="Apt, Suite (optional)" className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2.5 text-xs focus:outline-none focus:border-[#1E293B]" /></div>
                  <div className="grid grid-cols-3 gap-3">
                    <div><input type="text" value={form.city} onChange={e => change('city', e.target.value)} placeholder="City" className={`w-full border rounded-lg px-3 py-2.5 text-xs focus:outline-none focus:border-[#1E293B] ${errors.city ? 'border-red-400' : 'border-[#E5E7EB]'}`} /></div>
                    <div><input type="text" value={form.state} onChange={e => change('state', e.target.value)} placeholder="State" className={`w-full border rounded-lg px-3 py-2.5 text-xs focus:outline-none focus:border-[#1E293B] ${errors.state ? 'border-red-400' : 'border-[#E5E7EB]'}`} /></div>
                    <div><input type="text" value={form.postalCode} onChange={e => change('postalCode', e.target.value)} placeholder="ZIP" className={`w-full border rounded-lg px-3 py-2.5 text-xs focus:outline-none focus:border-[#1E293B] ${errors.postalCode ? 'border-red-400' : 'border-[#E5E7EB]'}`} /></div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <select value={form.country} onChange={e => change('country', e.target.value)} className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2.5 text-xs focus:outline-none focus:border-[#1E293B]">
                      <option value="US">United States</option><option value="UK">United Kingdom</option><option value="CA">Canada</option><option value="AU">Australia</option>
                    </select>
                    <input type="tel" value={form.phone} onChange={e => change('phone', e.target.value)} placeholder="Phone" className={`w-full border rounded-lg px-3 py-2.5 text-xs focus:outline-none focus:border-[#1E293B] ${errors.phone ? 'border-red-400' : 'border-[#E5E7EB]'}`} />
                  </div>
                </div>
              </div>
              <div className="border border-[#E5E7EB] rounded-xl p-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1E293B] mb-3">Notes (optional)</h3>
                <textarea value={form.notes} onChange={e => change('notes', e.target.value)} className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2.5 text-xs focus:outline-none focus:border-[#1E293B] resize-none h-16" placeholder="Special requests..." />
              </div>
              <button type="submit" disabled={createOrder.isPending} className="w-full bg-[#1E293B] text-white font-medium text-xs uppercase tracking-wider py-3.5 rounded-full hover:bg-[#334155] transition-colors disabled:opacity-50">
                {createOrder.isPending ? 'Processing...' : 'Place Order'}
              </button>
            </form>
          </div>
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="border border-[#E5E7EB] rounded-xl p-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1E293B] mb-4">Order Summary</h3>
              <div className="space-y-3 mb-4">
                {items.map(item => (
                  <div key={item.id} className="flex gap-3">
                    <div className="w-12 h-12 rounded bg-[#F9FAFB] overflow-hidden shrink-0"><img src={item.product?.image || ''} alt="" className="w-full h-full object-cover" /></div>
                    <div className="flex-1 min-w-0"><p className="text-xs text-[#1E293B] truncate">{item.product?.name}</p><p className="text-[9px] text-[#9CA3AF]">Qty: {item.quantity}</p></div>
                    <p className="text-xs font-medium text-[#1E293B]">${(Number(item.unitPrice) * (item.quantity ?? 1)).toFixed(2)}</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-[#E5E7EB] pt-3 space-y-1.5 text-xs">
                <div className="flex justify-between"><span className="text-[#6B7280]">Subtotal</span><span className="font-medium text-[#1E293B]">${subtotal.toFixed(2)} USD</span></div>
                <div className="flex justify-between"><span className="text-[#6B7280]">Shipping</span><span className="font-medium text-[#1E293B]">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span></div>
                <div className="border-t border-[#E5E7EB] pt-2 flex justify-between"><span className="font-semibold text-[#1E293B]">Total</span><span className="font-bold text-sm text-[#1E293B]">${total.toFixed(2)} USD</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
