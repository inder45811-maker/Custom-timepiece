import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '@/hooks/useAuth'
import { trpc } from '@/providers/trpc'
import { Package, User, LogOut, Clock } from 'lucide-react'

export default function Account() {
  const { user, isAuthenticated, isLoading: authLoading, logout } = useAuth()
  const navigate = useNavigate()
  const { data: orders, isLoading: ordersLoading } = trpc.order.getMyOrders.useQuery(undefined, {
    enabled: isAuthenticated,
    retry: false,
  })

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/login')
    }
  }, [authLoading, isAuthenticated, navigate])

  if (authLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  const statusColors: Record<string, string> = {
    processing: 'bg-[#D4AF37]/10 text-[#D4AF37]',
    shipped: 'bg-blue-100 text-blue-600',
    delivered: 'bg-emerald-100 text-emerald-600',
    cancelled: 'bg-red-100 text-red-600',
  }

  return (
    <div className="min-h-screen bg-[#F1F5F9]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-[280px_1fr] gap-8">
          {/* Sidebar */}
          <div className="lg:sticky lg:top-[120px] lg:self-start">
            <div className="bg-white rounded-xl p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-[#0B1426] flex items-center justify-center">
                  <User className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <p className="font-body font-semibold text-[#0B1426]">{user?.name || 'User'}</p>
                  <p className="text-xs text-[#94A3B8]">{user?.email || ''}</p>
                </div>
              </div>
              <nav className="space-y-1">
                <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37] text-sm font-medium">
                  <Package className="w-4 h-4" /> My Orders
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-[#1E293B] text-sm hover:bg-[#F1F5F9] transition-colors">
                  <User className="w-4 h-4" /> Profile
                </button>
                <button
                  onClick={logout}
                  className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-red-500 text-sm hover:bg-red-50 transition-colors"
                >
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </nav>
            </div>
          </div>

          {/* Content */}
          <div>
            <h1 className="font-display font-semibold text-[#0B1426] text-2xl mb-6">My Orders</h1>

            {ordersLoading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="bg-white rounded-xl p-6 animate-pulse">
                    <div className="h-4 bg-[#F1F5F9] rounded w-1/4 mb-3" />
                    <div className="h-3 bg-[#F1F5F9] rounded w-1/2" />
                  </div>
                ))}
              </div>
            ) : !orders || orders.length === 0 ? (
              <div className="bg-white rounded-xl p-12 text-center">
                <Package className="w-12 h-12 text-[#CBD5E1] mx-auto mb-4" />
                <h3 className="font-body font-semibold text-[#0B1426] mb-2">No orders yet</h3>
                <p className="text-[#94A3B8] text-sm">Your order history will appear here once you make a purchase.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order.id} className="bg-white rounded-xl p-6">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                      <div>
                        <p className="text-xs text-[#94A3B8]">Order Number</p>
                        <p className="font-body font-semibold text-[#0B1426]">{order.orderNumber}</p>
                      </div>
                      <div>
                        <p className="text-xs text-[#94A3B8]">Date</p>
                        <p className="font-body text-sm text-[#0B1426]">
                          {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : 'N/A'}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[#94A3B8]">Total</p>
                        <p className="font-body font-bold text-[#0B1426]">${Number(order.total).toFixed(2)} USD</p>
                      </div>
                      <div>
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${statusColors[order.status ?? 'processing']}`}>
                          <Clock className="w-3 h-3" />
                          {order.status?.charAt(0).toUpperCase()}{order.status?.slice(1)}
                        </span>
                      </div>
                    </div>
                    {order.items && order.items.length > 0 && (
                      <div className="border-t border-[#CBD5E1]/30 pt-4">
                        <p className="text-xs text-[#94A3B8] mb-2">Items</p>
                        <div className="space-y-2">
                          {order.items.map((item, i) => (
                            <div key={i} className="flex justify-between text-sm">
                              <span className="text-[#0B1426]">{item.productName} x{item.quantity}</span>
                              <span className="text-[#94A3B8]">${Number(item.unitPrice).toFixed(2)}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
