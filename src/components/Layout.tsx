import { Outlet, Link, useLocation } from 'react-router'
import { useState, useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { trpc } from '@/providers/trpc'
import { Search, ShoppingBag, User, Menu, X, LogOut, ChevronRight, ChevronLeft } from 'lucide-react'

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { user, isAuthenticated, logout } = useAuth()
  const location = useLocation()

  const { data: cartCountData } = trpc.cart.getCount.useQuery(undefined, { retry: false })
  const cartCount = cartCountData?.count ?? 0

  useEffect(() => {
    setMenuOpen(false)
    window.scrollTo(0, 0)
  }, [location.pathname])

  const isHome = location.pathname === '/'

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-[#E5E7EB]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14">
            {/* Left Nav */}
            <nav className="hidden md:flex items-center gap-6">
              <Link to="/shop" className="text-[11px] font-body font-medium uppercase tracking-[0.15em] text-[#1E293B] hover:text-black transition-colors">Watches</Link>
              <Link to="/configurator" className="text-[11px] font-body font-medium uppercase tracking-[0.15em] text-[#1E293B] hover:text-black transition-colors">Configurator</Link>
              <Link to="/shop" className="text-[11px] font-body font-medium uppercase tracking-[0.15em] text-[#1E293B] hover:text-black transition-colors">Contact</Link>
              <Link to="/shop" className="text-[11px] font-body font-medium uppercase tracking-[0.15em] text-[#1E293B] hover:text-black transition-colors">Reviews</Link>
              <Link to="/shop" className="text-[11px] font-body font-medium uppercase tracking-[0.15em] text-[#1E293B] hover:text-black transition-colors">FAQ</Link>
              <Link to="/shop" className="text-[11px] font-body font-medium uppercase tracking-[0.15em] text-[#1E293B] hover:text-black transition-colors">Watch Care</Link>
            </nav>

            {/* Mobile menu button */}
            <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            {/* Center Logo */}
            <Link to="/" className="absolute left-1/2 -translate-x-1/2 flex items-center gap-1.5">
              {/* Cross icon matching the site */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#1E293B]">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </Link>

            {/* Right */}
            <div className="flex items-center gap-4">
              <button className="hidden sm:flex items-center gap-1 text-[11px] font-body font-medium uppercase tracking-wider text-[#1E293B]">
                USD <ChevronRight className="w-3 h-3 rotate-90" />
              </button>
              <Link to="/shop" className="text-[#1E293B] hover:text-black transition-colors">
                <Search className="w-4 h-4" />
              </Link>
              {isAuthenticated ? (
                <div className="relative group">
                  <User className="w-4 h-4 text-[#1E293B] cursor-pointer" />
                  <div className="absolute right-0 top-full mt-2 w-44 bg-white border border-[#E5E7EB] rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                    <div className="p-3 border-b border-[#E5E7EB]">
                      <p className="text-xs font-medium text-[#1E293B] truncate">{user?.name}</p>
                    </div>
                    <Link to="/account" className="block px-4 py-2 text-xs text-[#6B7280] hover:text-[#1E293B] hover:bg-[#F9FAFB]">My Account</Link>
                    <button onClick={logout} className="w-full text-left px-4 py-2 text-xs text-red-500 hover:bg-red-50 flex items-center gap-1.5">
                      <LogOut className="w-3 h-3" /> Sign Out
                    </button>
                  </div>
                </div>
              ) : (
                <Link to="/login" className="text-[#1E293B] hover:text-black transition-colors">
                  <User className="w-4 h-4" />
                </Link>
              )}
              <Link to="/cart" className="text-[#1E293B] hover:text-black transition-colors relative">
                <ShoppingBag className="w-4 h-4" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-[#1E293B] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-[#E5E7EB] bg-white">
            <div className="px-4 py-3 space-y-1">
              {['Watches', 'Configurator', 'Contact', 'Reviews', 'FAQ', 'Watch Care'].map((item) => (
                <Link key={item} to={item === 'Watches' ? '/shop' : item === 'Configurator' ? '/configurator' : '/shop'} className="block py-2.5 text-sm font-medium text-[#1E293B] uppercase tracking-wider">
                  {item}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Announcement Bar */}
      <div className="bg-[#0B1426] text-white text-center py-2.5 relative">
        <button className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white">
          <ChevronLeft className="w-3 h-3" />
        </button>
        <p className="text-[10px] font-body font-medium uppercase tracking-[0.15em]">
          {isHome ? 'Worldwide Shipping Available' : 'Build Time 7 to 10 Working Days'}
        </p>
        <button className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white">
          <ChevronRight className="w-3 h-3" />
        </button>
      </div>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}

function Footer() {
  return (
    <footer className="bg-[#0B1426]">
      {/* Trust Badges */}
      <div className="border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-2 gap-8 text-center">
          <div>
            <span className="text-3xl">🇬🇧</span>
            <h4 className="text-white font-body font-semibold text-xs uppercase tracking-[0.15em] mt-3">Based in the UK</h4>
            <p className="text-[#94A3B8] text-xs mt-1">From an independent London workshop</p>
          </div>
          <div>
            <svg className="w-8 h-8 mx-auto text-[#60A5FA]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
            <h4 className="text-white font-body font-semibold text-xs uppercase tracking-[0.15em] mt-3">Premium Quality</h4>
            <p className="text-[#94A3B8] text-xs mt-1">904L Stainless Steel / Sapphire Crystal</p>
          </div>
        </div>
      </div>

      {/* Email Signup */}
      <div className="max-w-[1200px] mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto">
          <input
            type="email"
            placeholder="Email address"
            className="flex-1 bg-transparent border border-white/20 rounded-full px-6 py-3 text-sm text-white placeholder-[#94A3B8] focus:outline-none focus:border-white/40 transition-colors"
          />
          <button className="bg-white text-[#0B1426] font-body font-semibold text-[11px] uppercase tracking-[0.15em] px-8 py-3 rounded-full hover:bg-[#F1F5F9] transition-colors whitespace-nowrap">
            Sign Up for Freebies & Discounts
          </button>
        </div>
      </div>

      {/* Links & Social */}
      <div className="max-w-[1200px] mx-auto px-4 pb-8 text-center">
        <div className="flex items-center justify-center gap-6 mb-6">
          <a href="#" className="text-white hover:text-[#D4AF37] transition-colors">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
          </a>
          <a href="#" className="text-white hover:text-[#D4AF37] transition-colors">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.88-2.88 2.89 2.89 0 012.88-2.88c.28 0 .54.04.79.1v-3.5a6.36 6.36 0 00-.79-.05A6.34 6.34 0 003.25 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V8.73a8.23 8.23 0 004.79 1.53v-3.5a4.85 4.85 0 01-1.12-.07z"/></svg>
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] font-body uppercase tracking-[0.1em] text-[#94A3B8]">
          <a href="#" className="hover:text-white transition-colors">Terms and Policies</a>
          <a href="#" className="hover:text-white transition-colors">Watch Care</a>
          <a href="#" className="hover:text-white transition-colors">No Affiliation</a>
        </div>

        <div className="mt-6 text-center">
          <Link to="/" className="inline-flex items-center gap-1.5 text-white font-body font-semibold text-xs uppercase tracking-[0.15em]">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Custom Timepiece
          </Link>
          <p className="text-[#94A3B8] text-[10px] mt-2">&copy; 2026</p>
        </div>

        {/* Payment Icons */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {['AMEX','Apple Pay','Visa','Discover','G Pay','UnionPay','Mastercard'].map((pm) => (
            <div key={pm} className="w-9 h-6 bg-white/10 rounded flex items-center justify-center">
              <span className="text-[6px] text-white/60 font-bold">{pm}</span>
            </div>
          ))}
        </div>
      </div>
    </footer>
  )
}
