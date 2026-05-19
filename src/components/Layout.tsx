import { Outlet, Link, useLocation } from 'react-router'
import { useState, useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { trpc } from '@/providers/trpc'
import { Search, User, ShoppingBag, Menu, X, LogOut } from 'lucide-react'

export default function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { user, isAuthenticated, logout } = useAuth()
  const location = useLocation()

  const { data: cartCountData } = trpc.cart.getCount.useQuery(undefined, { retry: false })
  const cartCount = cartCountData?.count ?? 0

  useEffect(() => {
    setMobileMenuOpen(false)
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Announcement Bar */}
      <div className="bg-white border-b border-[#E5E7EB] text-center py-1.5">
        <p className="text-[11px] font-medium font-body uppercase tracking-[0.12em] text-[#111827]">
          BUY 2, GET 20% OFF | LIMITED TIME
        </p>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-[#E5E7EB]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14">
            {/* Mobile menu button */}
            <button
              className="lg:hidden p-1 -ml-1"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5 text-[#111827]" />
            </button>

            {/* Logo */}
            <Link to="/" className="flex flex-col items-start leading-none">
              <span className="text-lg font-bold tracking-tight text-[#111827]" style={{ fontFamily: "'DM Sans', sans-serif" }}>MCW</span>
              <span className="text-[8px] font-medium uppercase tracking-[0.2em] text-[#6B7280]">Custom Timepiece</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              <Link to="/shop" className="text-sm text-[#111827] hover:text-[#6B7280] transition-colors font-body">Shop</Link>
              <Link to="/configurator" className="text-sm text-[#111827] hover:text-[#6B7280] transition-colors font-body">Configurator</Link>
              <Link to="/shop" className="text-sm text-[#111827] hover:text-[#6B7280] transition-colors font-body">FAQ</Link>
              <Link to="/shop" className="text-sm text-[#111827] hover:text-[#6B7280] transition-colors font-body">Contact</Link>
              <Link to="/shop" className="text-sm text-[#111827] hover:text-[#6B7280] transition-colors font-body">Track Your Order</Link>
            </nav>

            {/* Right icons */}
            <div className="flex items-center gap-4">
              <button className="hidden sm:block text-[#111827] hover:text-[#6B7280] transition-colors" aria-label="Search">
                <Search className="w-[18px] h-[18px]" />
              </button>
              {isAuthenticated ? (
                <div className="relative group">
                  <User className="w-[18px] h-[18px] text-[#111827] cursor-pointer" />
                  <div className="absolute right-0 top-full mt-2 w-44 bg-white border border-[#E5E7EB] rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                    <div className="p-3 border-b border-[#E5E7EB]">
                      <p className="text-xs font-medium text-[#111827] truncate">{user?.name}</p>
                      <p className="text-[10px] text-[#9CA3AF] truncate">{user?.email}</p>
                    </div>
                    <Link to="/account" className="block px-4 py-2 text-xs text-[#6B7280] hover:text-[#111827] hover:bg-[#F9FAFB]">My Account</Link>
                    <button onClick={logout} className="w-full text-left px-4 py-2 text-xs text-red-500 hover:bg-red-50 flex items-center gap-1.5">
                      <LogOut className="w-3 h-3" /> Sign Out
                    </button>
                  </div>
                </div>
              ) : (
                <Link to="/login" className="text-[#111827] hover:text-[#6B7280] transition-colors">
                  <User className="w-[18px] h-[18px]" />
                </Link>
              )}
              <Link to="/cart" className="relative text-[#111827] hover:text-[#6B7280] transition-colors">
                <ShoppingBag className="w-[18px] h-[18px]" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 min-w-[16px] h-4 bg-[#111827] text-white text-[9px] font-medium rounded-full flex items-center justify-center px-1">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[60]">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileMenuOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-[280px] bg-white overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-[#E5E7EB]">
              <Link to="/" className="flex flex-col leading-none" onClick={() => setMobileMenuOpen(false)}>
                <span className="text-lg font-bold text-[#111827]">MCW</span>
                <span className="text-[8px] font-medium uppercase tracking-[0.2em] text-[#6B7280]">Custom Timepiece</span>
              </Link>
              <button onClick={() => setMobileMenuOpen(false)}><X className="w-5 h-5 text-[#111827]" /></button>
            </div>
            <nav className="p-4 space-y-1">
              {['Shop', 'Configurator', 'FAQ', 'Contact', 'Track Your Order'].map((item) => (
                <Link key={item} to={item === 'Shop' ? '/shop' : item === 'Configurator' ? '/configurator' : '/shop'}
                  className="block py-2.5 text-sm font-medium text-[#111827]"
                  onClick={() => setMobileMenuOpen(false)}>
                  {item}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}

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
    <footer className="bg-white border-t border-[#E5E7EB]">
      {/* Trust Badges */}
      <div className="max-w-[1200px] mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: 'truck', title: 'Free Express Shipping', desc: '5-10 business days' },
            { icon: 'shield', title: '2 Year Warranty', desc: 'Full coverage' },
            { icon: 'award', title: 'ISO-Certified Durability', desc: '904L stainless steel' },
            { icon: 'refresh', title: '30-Day Hassle Free Returns', desc: 'No questions asked' },
          ].map((badge, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-[#F9FAFB] flex items-center justify-center shrink-0">
                {badge.icon === 'truck' && <svg className="w-5 h-5 text-[#111827]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" /></svg>}
                {badge.icon === 'shield' && <svg className="w-5 h-5 text-[#111827]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.17-.16-2.312-.46-3.405a12.082 12.082 0 00-3.16-5.441 12.082 12.082 0 00-5.44-3.16 11.959 11.959 0 00-3.405-.46h-.073z" /></svg>}
                {badge.icon === 'award' && <svg className="w-5 h-5 text-[#111827]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" /></svg>}
                {badge.icon === 'refresh' && <svg className="w-5 h-5 text-[#111827]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" /></svg>}
              </div>
              <div>
                <h4 className="text-xs font-medium text-[#111827]">{badge.title}</h4>
                <p className="text-[10px] text-[#9CA3AF] mt-0.5">{badge.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Icons */}
      <div className="border-t border-[#E5E7EB]">
        <div className="max-w-[1200px] mx-auto px-4 py-4 flex items-center justify-center gap-3 flex-wrap">
          {['AMEX', 'Apple Pay', 'Visa', 'Discover', 'G Pay', 'UnionPay', 'Mastercard', 'Shop Pay'].map((pm) => (
            <div key={pm} className="h-5 px-2 bg-[#F9FAFB] rounded flex items-center justify-center">
              <span className="text-[8px] font-medium text-[#9CA3AF]">{pm}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-[#E5E7EB] py-4 text-center">
        <p className="text-[10px] text-[#9CA3AF]">&copy; 2026 Custom Timepiece. All rights reserved.</p>
      </div>
    </footer>
  )
}
