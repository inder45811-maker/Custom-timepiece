import { Link } from 'react-router'
import { Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-white">
      <div className="text-center px-4">
        <h1 className="font-display font-bold text-[#1E293B]" style={{ fontSize: 'clamp(60px, 10vw, 100px)', lineHeight: 1 }}>404</h1>
        <p className="text-[#9CA3AF] text-sm mt-2">Page not found</p>
        <Link to="/" className="mt-5 inline-flex items-center gap-1.5 bg-[#1E293B] text-white text-[11px] uppercase tracking-wider px-6 py-3 rounded-full hover:bg-[#334155] transition-colors">
          <Home className="w-3.5 h-3.5" /> Back to Home
        </Link>
      </div>
    </div>
  )
}
