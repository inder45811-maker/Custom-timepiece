import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '@/hooks/useAuth'
import { trpc } from '@/providers/trpc'
import { Package, User, LogOut, Clock } from 'lucide-react'

export default function Account() {
  const { user, isAuthenticated, isLoading: authLoading, logout } = useAuth()
  const navigate = useNavigate()
  const { data: orders, isLoading } = trpc.order.getMyOrders.useQuery(undefined, { enabled: isAuthenticated, retry: false })

  useEffect(() => { if (!authLoading && !isAuthenticated) navigate('/login') }, [authLoading, isAuthenticated, navigate])
  if (authLoading) return <div className="min-h-[60vh] flex items-center justify-center"><div className="w-8 h-8 border-2 border-[#1E293B] border-t-transparent rounded-full animate-spin" /></div>
  if (!isAuthenticated) return null

  const statusColors: Record<string, string> = { processing: 'bg-[#FEF3C7] text-[#92400E]', shipped: 'bg-blue-50 text-blue-600', delivered: 'bg-[#DCFCE7] text-[#166534]', cancelled: 'bg-red-50 text-red-600' }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1000px] mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-[240px_1fr] gap-8">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="border border-[#E5E7EB] rounded-xl p-5">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-full bg-[#1E293B] flex items-center justify-center"><User className="w-4 h-4 text-white" /></div>
                <div><p className="text-sm font-semibold text-[#1E293B]">{user?.name || 'User'}</p><p className="text-[10px] text-[#9CA3AF]">{user?.email}</p></div>
              </div>
              <nav className="space-y-0.5">
                <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F3F4F6] text-[#1E293B] text-xs font-medium"><Package className="w-3.5 h-3.5" /> My Orders</button>
                <button onClick={logout} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-red-500 text-xs hover:bg-red-50"><LogOut className="w-3.5 h-3.5" /> Sign Out</button>
              </nav>
            </div>
          </div>
          <div>
            <h1 className="font-display font-semibold text-[#1E293B] text-xl mb-6">My Orders</h1>
            {isLoading ? <div className="space-y-3">{[...Array(2)].map((_, i) => <div key={i} className="border border-[#E5E7EB] rounded-xl p-5 animate-pulse"><div className="h-4 bg-[#F3F4F6] rounded w-1/4" /></div>)}</div>
              : !orders?.length ? <div className="border border-[#E5E7EB] rounded-xl p-10 text-center"><Package className="w-10 h-10 text-[#E5E7EB] mx-auto mb-3" /><p className="text-sm text-[#6B7280]">No orders yet</p></div>
                : <div className="space-y-3">{orders.map(order => (
                  <div key={order.id} className="border border-[#E5E7EB] rounded-xl p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                      <div><p className="text-[9px] text-[#9CA3AF]">Order #</p><p className="text-sm font-semibold">{order.orderNumber}</p></div>
                      <div><p className="text-[9px] text-[#9CA3AF]">Date</p><p className="text-xs">{order.createdAt ? new Date(order.createdAt).toLocaleDateString() : 'N/A'}</p></div>
                      <div><p className="text-[9px] text-[#9CA3AF]">Total</p><p className="text-sm font-bold">${Number(order.total).toFixed(2)} USD</p></div>
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-medium ${statusColors[order.status ?? 'processing']}`}><Clock className="w-2.5 h-2.5" />{order.status}</span>
                    </div>
                    {order.items?.map((item, i) => <div key={i} className="flex justify-between py-1 text-xs border-t border-[#E5E7EB]/50"><span>{item.productName} x{item.quantity}</span><span className="text-[#9CA3AF]">${Number(item.unitPrice).toFixed(2)}</span></div>)}
                  </div>
                ))}</div>
            }
          </div>
        </div>
      </div>
    </div>
  )
}
