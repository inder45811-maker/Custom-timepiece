import { Link } from 'react-router'
import { Home, ArrowRight } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-[#F1F5F9]">
      <div className="text-center px-4">
        <h1 className="font-display font-bold text-[#0B1426]" style={{ fontSize: 'clamp(60px, 12vw, 120px)' }}>
          404
        </h1>
        <p className="text-[#94A3B8] font-body text-lg mt-2">Page not found</p>
        <p className="text-[#94A3B8] font-body text-sm mt-1 max-w-sm mx-auto">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-[#D4AF37] text-[#0B1426] font-body font-semibold text-sm uppercase tracking-wider px-6 py-3 rounded-lg hover:bg-[#E5C158] transition-colors mt-6"
        >
          <Home className="w-4 h-4" />
          Back to Home
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  )
}
