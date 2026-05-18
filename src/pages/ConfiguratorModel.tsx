import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router'
import { trpc } from '@/providers/trpc'

export default function ConfiguratorModel() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const { data: model, isLoading } = trpc.configurator.getModel.useQuery(
    { slug: slug ?? '' },
    { enabled: !!slug }
  )
  const [configuration, setConfiguration] = useState<Record<string, string>>({})

  const { data: priceData } = trpc.configurator.calculatePrice.useQuery(
    { productId: model?.id ?? 0, configuration },
    { enabled: !!model?.id && Object.keys(configuration).length > 0 }
  )

  const utils = trpc.useUtils()
  const addToCart = trpc.cart.add.useMutation({
    onSuccess: () => {
      utils.cart.getCount.invalidate()
      utils.cart.get.invalidate()
      navigate('/cart')
    },
  })

  // Initialize defaults
  useEffect(() => {
    if (model?.optionGroups) {
      const defaults: Record<string, string> = {}
      Object.entries(model.optionGroups).forEach(([group, options]) => {
        if (options[0]) defaults[group] = options[0].optionValue
      })
      setConfiguration(defaults)
    }
  }, [model])

  const totalPrice = priceData?.totalPrice ?? Number(model?.basePrice ?? 0)

  const handleSelect = (group: string, value: string) => {
    setConfiguration(prev => ({ ...prev, [group]: value }))
  }

  const handleAddToCart = () => {
    if (!model) return
    addToCart.mutate({ productId: model.id, configuration, quantity: 1 })
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-10 h-10 border-2 border-[#1E293B] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!model) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <h2 className="text-lg font-display font-semibold text-[#1E293B]">Model not found</h2>
          <Link to="/configurator" className="mt-3 text-sm text-[#6B7280] hover:underline inline-block">Back to Configurator</Link>
        </div>
      </div>
    )
  }

  const optionGroups = model.optionGroups as Record<string, Array<{
    id: number
    groupName: string
    optionValue: string
    optionLabel: string
    priceModifier: string
    colorCode: string | null
  }>>

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1400px] mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_420px] gap-8">
          {/* Left: Options */}
          <div className="space-y-6 overflow-y-auto max-h-[calc(100vh-140px)] pr-2">
            {Object.entries(optionGroups).map(([groupName, options]) => {
              const selected = options.find(o => o.optionValue === configuration[groupName])
              return (
                <div key={groupName}>
                  {/* Group Header */}
                  <div className="flex items-center justify-between mb-3 border-b border-[#E5E7EB] pb-2">
                    <h3 className="font-body font-semibold text-[#1E293B] text-xs uppercase tracking-[0.1em]">{groupName}</h3>
                    <span className="text-xs text-[#6B7280] font-body">{selected?.optionLabel}</span>
                  </div>
                  {/* Swatch Grid */}
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                    {options.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => handleSelect(groupName, option.optionValue)}
                        className={`relative aspect-square rounded-lg border-2 overflow-hidden transition-all duration-200 ${
                          configuration[groupName] === option.optionValue
                            ? 'border-[#1E293B] ring-2 ring-[#1E293B]/10'
                            : 'border-[#E5E7EB] hover:border-[#CBD5E1]'
                        }`}
                        title={option.optionLabel}
                      >
                        {/* Visual swatch */}
                        <div className="absolute inset-1 rounded flex items-center justify-center"
                          style={{
                            background: option.colorCode
                              ? `linear-gradient(135deg, ${option.colorCode}dd, ${option.colorCode})`
                              : 'linear-gradient(135deg, #F3F4F6, #E5E7EB)',
                          }}
                        >
                          {!option.colorCode && (
                            <span className="text-[8px] text-[#6B7280] font-medium text-center px-1 leading-tight">
                              {option.optionLabel}
                            </span>
                          )}
                        </div>
                        {/* Selected indicator */}
                        {configuration[groupName] === option.optionValue && (
                          <div className="absolute top-0.5 left-0.5 w-3 h-3 bg-[#1E293B] rounded-full flex items-center justify-center">
                            <svg className="w-2 h-2 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )
            })}
            <p className="text-[10px] text-[#94A3B8] pt-4">Powered by kickflip</p>
          </div>

          {/* Right: Preview */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            {/* Price */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-xl font-body font-medium text-[#1E293B]">
                ${totalPrice.toFixed(2)} USD
              </span>
              <div className="flex gap-2">
                <button className="w-8 h-8 flex items-center justify-center text-[#6B7280] hover:text-[#1E293B]">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
                  </svg>
                </button>
                <button className="w-8 h-8 flex items-center justify-center text-[#6B7280] hover:text-[#1E293B]">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path d="M8 7a4 4 0 118 0 4 4 0 01-8 0zm8 0v2m0 4H8m8 0v2m0 4H8" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Watch Preview */}
            <div className="bg-[#F9FAFB] rounded-xl p-8 flex items-center justify-center aspect-[3/4] max-h-[500px]">
              <img
                src={model.image || '/images/hero-watch.png'}
                alt={model.name}
                className="max-w-full max-h-full object-contain"
                style={{ filter: 'drop-shadow(0 12px 30px rgba(0,0,0,0.1))' }}
              />
            </div>

            {/* Dots */}
            <div className="flex items-center justify-center gap-1.5 mt-4">
              <span className="w-2 h-2 rounded-full bg-[#1E293B]" />
              <span className="w-2 h-2 rounded-full bg-[#CBD5E1]" />
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              disabled={addToCart.isPending || !model.inStock}
              className="mt-6 w-full bg-[#1E293B] text-white font-body font-medium text-xs uppercase tracking-wider py-4 rounded-full hover:bg-[#334155] transition-colors disabled:opacity-50"
            >
              {addToCart.isPending ? 'Adding...' : 'Add to cart'}
            </button>

            {/* Trust badges */}
            <div className="grid grid-cols-2 gap-4 mt-8 text-center">
              <div>
                <span className="text-xl">🇬🇧</span>
                <p className="text-[10px] font-body font-semibold uppercase tracking-wider text-[#1E293B] mt-1">Based in the UK</p>
                <p className="text-[9px] text-[#6B7280]">From an independent London workshop</p>
              </div>
              <div>
                <svg className="w-6 h-6 mx-auto text-[#60A5FA]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
                </svg>
                <p className="text-[10px] font-body font-semibold uppercase tracking-wider text-[#1E293B] mt-1">Premium Quality</p>
                <p className="text-[9px] text-[#6B7280]">904L Stainless Steel / Sapphire Crystal</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
