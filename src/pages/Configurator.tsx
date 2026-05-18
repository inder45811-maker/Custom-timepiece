import { Link } from 'react-router'
import { trpc } from '@/providers/trpc'

export default function Configurator() {
  const { data: models } = trpc.configurator.getModels.useQuery()

  const display = models ?? [
    { id: 1, name: 'DAY-DATE CONFIGURATOR', slug: 'daydate-configurator', basePrice: '315.00', image: '/images/config-daydate.jpg', inStock: true },
    { id: 2, name: 'SEIKOJUST CONFIGURATOR', slug: 'seikojust-configurator', basePrice: '299.00', image: '/images/config-seikojust.jpg', inStock: true },
    { id: 3, name: 'GMT CONFIGURATOR', slug: 'gmt-configurator', basePrice: '299.00', image: '/images/config-gmt.jpg', inStock: true },
    { id: 4, name: 'SEITONA CONFIGURATOR', slug: 'seitona-configurator', basePrice: '299.00', image: '/images/config-seitona.jpg', inStock: true },
    { id: 5, name: 'OAK CONFIGURATOR', slug: 'oak-configurator', basePrice: '329.00', image: '/images/config-oak.jpg', inStock: true },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b border-[#E5E7EB] py-10">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <h1 className="font-display font-semibold text-[#1E293B]" style={{ fontSize: 'clamp(24px, 3.5vw, 40px)' }}>
            Choose The Model You Want To Configure
          </h1>
        </div>
      </div>

      {/* Models Grid */}
      <div className="max-w-[1400px] mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
          {display.map((model) => (
            <Link
              key={model.id}
              to={`/configurator/${model.slug}`}
              className="group block"
            >
              <div className="relative aspect-square rounded-lg overflow-hidden bg-[#F9FAFB]">
                <img src={model.image || '/images/hero-watch.png'} alt={model.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                {/* Rotating arrows around image */}
                <div className="absolute inset-0 pointer-events-none">
                  <svg className="absolute top-3 left-3 w-5 h-5 text-[#1E293B]/15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  <svg className="absolute top-3 right-3 w-5 h-5 text-[#1E293B]/15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </div>
                {!model.inStock && (
                  <div className="absolute top-3 left-3 bg-[#1E293B] text-white text-[9px] font-medium uppercase tracking-wider px-2 py-1 rounded-sm">Sold out</div>
                )}
              </div>
              <h3 className="mt-3 font-body font-medium text-[#1E293B] text-xs text-center group-hover:underline">{model.name}</h3>
              <p className="text-center text-xs text-[#1E293B] font-medium mt-1">${Number(model.basePrice).toFixed(2)} USD</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
