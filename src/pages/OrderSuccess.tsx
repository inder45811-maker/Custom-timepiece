import { Link, useSearchParams } from 'react-router'
import { CheckCircle, ArrowRight, Package } from 'lucide-react'

export default function OrderSuccess() {
  const [searchParams] = useSearchParams()
  const orderNumber = searchParams.get('order') ?? ''

  return (
    <div className="min-h-[80vh] bg-[#F1F5F9] flex items-center justify-center py-16">
      <div className="max-w-md mx-auto px-4 text-center">
        <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-emerald-500" />
        </div>

        <h1 className="font-display font-bold text-[#0B1426]" style={{ fontSize: 'clamp(28px, 4vw, 40px)' }}>
          ORDER CONFIRMED
        </h1>

        {orderNumber && (
          <p className="mt-3 text-[#94A3B8] font-body">
            Order number: <span className="font-semibold text-[#0B1426]">{orderNumber}</span>
          </p>
        )}

        <p className="mt-6 text-[#1E293B] font-body text-sm leading-relaxed">
          Thank you for your order. We will start building your custom timepiece right away.
          Build time: <span className="font-semibold">7-10 working days</span>.
          You will receive an email confirmation shortly.
        </p>

        <div className="mt-4 flex items-center justify-center gap-2 text-sm text-[#94A3B8]">
          <Package className="w-4 h-4" />
          <span>Estimated delivery: 10-14 business days</span>
        </div>

        <div className="mt-10 space-y-3">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-[#D4AF37] text-[#0B1426] font-body font-semibold text-sm uppercase tracking-wider px-8 py-4 rounded-lg hover:bg-[#E5C158] transition-colors"
          >
            Continue Shopping <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="mt-6 flex items-center justify-center gap-6 text-xs text-[#94A3B8]">
          <div className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            Secure Checkout
          </div>
          <div className="flex items-center gap-1">
            <Package className="w-4 h-4" />
            Insured Shipping
          </div>
        </div>
      </div>
    </div>
  )
}
