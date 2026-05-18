import { Link, useSearchParams } from 'react-router'
import { CheckCircle, ArrowRight, Package, ShieldCheck } from 'lucide-react'

export default function OrderSuccess() {
  const [params] = useSearchParams()
  const orderNumber = params.get('order') ?? ''

  return (
    <div className="min-h-[70vh] bg-[#F9FAFB] flex items-center justify-center py-16">
      <div className="max-w-sm mx-auto px-4 text-center">
        <div className="w-16 h-16 rounded-full bg-[#DCFCE7] flex items-center justify-center mx-auto mb-5">
          <CheckCircle className="w-8 h-8 text-[#16A34A]" />
        </div>
        <h1 className="font-display font-bold text-[#1E293B] text-2xl">ORDER CONFIRMED</h1>
        {orderNumber && <p className="mt-2 text-[#6B7280] text-sm">Order #{orderNumber}</p>}
        <p className="mt-4 text-[#1E293B] text-xs leading-relaxed">
          Thank you for your order. We will start building your custom timepiece right away.
          Build time: <strong>7-10 working days</strong>.
        </p>
        <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#9CA3AF]">
          <Package className="w-3.5 h-3.5" /> Estimated delivery: 10-14 business days
        </div>
        <Link to="/shop" className="mt-8 inline-flex items-center gap-2 bg-[#1E293B] text-white font-medium text-[11px] uppercase tracking-wider px-8 py-3 rounded-full hover:bg-[#334155] transition-colors">
          Continue Shopping <ArrowRight className="w-3 h-3" />
        </Link>
        <div className="mt-6 flex items-center justify-center gap-4 text-[10px] text-[#9CA3AF]">
          <span className="flex items-center gap-1"><ShieldCheck className="w-3 h-3" /> Secure</span>
          <span className="flex items-center gap-1"><Package className="w-3 h-3" /> Insured</span>
        </div>
      </div>
    </div>
  )
}
