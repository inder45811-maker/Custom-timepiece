import { Outlet } from 'react-router'
import { Link, useLocation } from 'react-router'
import { useState, useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { trpc } from '@/providers/trpc'
import { Watch, Search, ShoppingBag, User, Menu, X, LogOut } from 'lucide-react'

export default function Layout() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { user, isAuthenticated, logout } = useAuth()
  const location = useLocation()
  const isHome = location.pathname === '/'

  const { data: cartCountData } = trpc.cart.getCount.useQuery(undefined, {
    retry: false,
  })
  const cartCount = cartCountData?.count ?? 0

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    window.scrollTo(0, 0)
  }, [location.pathname])

  const navBg = scrolled || !isHome
    ? 'bg-[#0B1426]/95 backdrop-blur-xl border-b border-white/10'
    : 'bg-transparent'

  return (
    <div className="min-h-screen flex flex-col">
      {/* Announcement Bar */}
      <div className="bg-[#0B1426] text-center py-2.5 px-4 border-b border-white/5">
        <p className="text-[11px] font-body font-medium tracking-[0.15em] uppercase text-[#D4AF37]">
          Build Time 7 to 10 Working Days — Worldwide Shipping Available
        </p>
      </div>

      {/* Navigation */}
      <nav className={`fixed top-[37px] left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left: Logo */}
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <Watch className="w-6 h-6 text-[#D4AF37]" />
              <span className="font-display font-bold text-white text-lg tracking-wide hidden sm:block">
                CUSTOM TIMEPIECE
              </span>
            </Link>

            {/* Center: Nav Links (desktop) */}
            <div className="hidden md:flex items-center gap-8">
              <Link to="/shop" className="text-[13px] font-body font-medium uppercase tracking-[0.12em] text-[#94A3B8] hover:text-white transition-colors duration-200">
                Watches
              </Link>
              <Link to="/configurator" className="text-[13px] font-body font-medium uppercase tracking-[0.12em] text-[#94A3B8] hover:text-white transition-colors duration-200">
                Configurator
              </Link>
              <Link to="/shop?bestseller=true" className="text-[13px] font-body font-medium uppercase tracking-[0.12em] text-[#94A3B8] hover:text-white transition-colors duration-200">
                Collections
              </Link>
              <Link to="/shop" className="text-[13px] font-body font-medium uppercase tracking-[0.12em] text-[#94A3B8] hover:text-white transition-colors duration-200">
                About
              </Link>
            </div>

            {/* Right: Icons */}
            <div className="flex items-center gap-4">
              <Link to="/shop" className="text-[#94A3B8] hover:text-white transition-colors">
                <Search className="w-5 h-5" />
              </Link>
              <Link to="/cart" className="text-[#94A3B8] hover:text-white transition-colors relative">
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-[#D4AF37] text-[#0B1426] text-[10px] font-bold rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
              {isAuthenticated ? (
                <div className="relative group">
                  <button className="text-[#94A3B8] hover:text-white transition-colors flex items-center gap-1">
                    <User className="w-5 h-5" />
                  </button>
                  <div className="absolute right-0 top-full mt-2 w-48 bg-[#0F1D3A] border border-white/10 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <div className="p-3 border-b border-white/10">
                      <p className="text-white text-sm font-medium truncate">{user?.name || 'User'}</p>
                    </div>
                    <Link to="/account" className="block px-4 py-2.5 text-sm text-[#94A3B8] hover:text-white hover:bg-white/5 transition-colors">
                      My Account
                    </Link>
                    <button onClick={logout} className="w-full text-left px-4 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-white/5 transition-colors flex items-center gap-2">
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </div>
                </div>
              ) : (
                <Link to="/login" className="text-[#94A3B8] hover:text-white transition-colors">
                  <User className="w-5 h-5" />
                </Link>
              )}
              <button
                className="md:hidden text-[#94A3B8] hover:text-white transition-colors"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-[#0B1426]/98 backdrop-blur-xl border-t border-white/10">
            <div className="px-4 py-4 space-y-1">
              <Link to="/shop" className="block py-3 text-sm font-medium uppercase tracking-wider text-[#94A3B8] hover:text-white transition-colors">
                Watches
              </Link>
              <Link to="/configurator" className="block py-3 text-sm font-medium uppercase tracking-wider text-[#94A3B8] hover:text-white transition-colors">
                Configurator
              </Link>
              <Link to="/shop?bestseller=true" className="block py-3 text-sm font-medium uppercase tracking-wider text-[#94A3B8] hover:text-white transition-colors">
                Collections
              </Link>
              <Link to="/shop" className="block py-3 text-sm font-medium uppercase tracking-wider text-[#94A3B8] hover:text-white transition-colors">
                About
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Spacer for fixed nav */}
      <div className="h-[101px]" />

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
    <footer className="bg-[#0B1426] border-t border-white/5">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Trust Badges */}
          <div className="space-y-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#162544] flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div>
                <h4 className="text-white font-body font-semibold text-sm">Based in the UK</h4>
                <p className="text-[#94A3B8] text-xs mt-1">From an independent London workshop</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#162544] flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <h4 className="text-white font-body font-semibold text-sm">Premium Quality</h4>
                <p className="text-[#94A3B8] text-xs mt-1">904L Stainless Steel / Sapphire Crystal</p>
              </div>
            </div>
          </div>

          {/* Email Signup */}
          <div>
            <h4 className="text-white font-body font-semibold text-xs uppercase tracking-[0.12em] mb-4">
              Sign Up for Freebies & Discounts
            </h4>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Email address"
                className="flex-1 bg-[#162544] border border-[#CBD5E1]/20 rounded-lg px-4 py-2.5 text-sm text-white placeholder-[#94A3B8] focus:outline-none focus:border-[#D4AF37] transition-colors"
              />
              <button className="bg-[#D4AF37] text-[#0B1426] font-body font-semibold text-xs uppercase tracking-wider px-4 py-2.5 rounded-lg hover:bg-[#E5C158] transition-colors shrink-0">
                Sign Up
              </button>
            </div>
          </div>

          {/* Links */}
          <div className="space-y-3">
            <Link to="/shop" className="block text-[#94A3B8] text-sm hover:text-white transition-colors">Terms and Policies</Link>
            <Link to="/shop" className="block text-[#94A3B8] text-sm hover:text-white transition-colors">Watch Care</Link>
            <Link to="/shop" className="block text-[#94A3B8] text-sm hover:text-white transition-colors">No Affiliation</Link>
            <Link to="/shop" className="block text-[#94A3B8] text-sm hover:text-white transition-colors">Contact</Link>
          </div>

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Watch className="w-5 h-5 text-[#D4AF37]" />
              <span className="font-display font-bold text-white text-sm tracking-wide">
                CUSTOM TIMEPIECE
              </span>
            </div>
            <p className="text-[#94A3B8] text-xs">
              &copy; 2026 Custom Timepiece. All rights reserved.
            </p>
            <div className="flex gap-3 mt-4">
              <div className="w-8 h-5 bg-[#162544] rounded flex items-center justify-center">
                <span className="text-[8px] text-white font-bold">VISA</span>
              </div>
              <div className="w-8 h-5 bg-[#162544] rounded flex items-center justify-center">
                <span className="text-[7px] text-white font-bold">MC</span>
              </div>
              <div className="w-8 h-5 bg-[#162544] rounded flex items-center justify-center">
                <span className="text-[7px] text-white font-bold">AMEX</span>
              </div>
              <div className="w-8 h-5 bg-[#162544] rounded flex items-center justify-center">
                <span className="text-[6px] text-white font-bold">PP</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
