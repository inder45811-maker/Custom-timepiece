import { Link } from 'react-router'
import { trpc } from '@/providers/trpc'
import { ArrowRight } from 'lucide-react'

export default function Configurator() {
  const { data: models } = trpc.configurator.getModels.useQuery()

  const defaultModels = [
    { id: 1, name: 'DAY-DATE CONFIGURATOR', slug: 'daydate-configurator', basePrice: '315.00', image: '/images/config-daydate.jpg', inStock: true },
    { id: 2, name: 'SEIKOJUST CONFIGURATOR', slug: 'seikojust-configurator', basePrice: '299.00', image: '/images/config-seikojust.jpg', inStock: true },
    { id: 3, name: 'GMT CONFIGURATOR', slug: 'gmt-configurator', basePrice: '299.00', image: '/images/config-gmt.jpg', inStock: true },
    { id: 4, name: 'SEITONA CONFIGURATOR', slug: 'seitona-configurator', basePrice: '299.00', image: '/images/config-seitona.jpg', inStock: true },
    { id: 5, name: 'OAK CONFIGURATOR', slug: 'oak-configurator', basePrice: '329.00', image: '/images/config-oak.jpg', inStock: true },
  ]

  const displayModels = models ?? defaultModels

  return (
    <div>
      {/* Hero */}
      <div className="bg-[#0B1426] pt-16 pb-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display font-semibold text-white" style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}>
            Choose The Model You Want To Configure
          </h1>
          <p className="mt-4 text-[#94A3B8] font-body max-w-xl mx-auto">
            Select a watch model below to start customizing every detail of your perfect timepiece.
          </p>
        </div>
      </div>

      {/* Models Grid */}
      <div className="bg-white py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {displayModels.map((model) => (
              <Link
                key={model.id}
                to={`/configurator/${model.slug}`}
                className="group block border border-[#CBD5E1]/60 rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative aspect-[3/2] rounded-xl overflow-hidden bg-[#F1F5F9] mb-4">
                  <img
                    src={model.image || '/images/hero-watch.png'}
                    alt={model.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {!model.inStock && (
                    <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
                      <span className="bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full">Sold Out</span>
                    </div>
                  )}
                </div>
                <h3 className="font-body font-semibold text-[#0B1426] text-sm text-center group-hover:text-[#D4AF37] transition-colors">
                  {model.name}
                </h3>
                <p className="text-center text-[#0B1426] font-body font-bold mt-2">
                  ${Number(model.basePrice).toFixed(2)} USD
                </p>
                <div className="mt-4 flex items-center justify-center gap-1 text-[#D4AF37] text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Configure Now <ArrowRight className="w-3 h-3" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
