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
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#1E293B] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!model) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-lg font-semibold">Model not found</h2>
          <Link to="/configurator" className="mt-3 text-sm text-[#6B7280] hover:underline inline-block">Back</Link>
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
    previewImage: string | null
    colorCode: string | null
  }>>

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1400px] mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_440px] gap-10">
          {/* Left: Option Groups */}
          <div className="space-y-6 overflow-y-auto max-h-[calc(100vh-120px)] pr-2">
            {Object.entries(optionGroups).map(([groupName, options]) => {
              const selected = options.find(o => o.optionValue === configuration[groupName])
              const hasImages = options.some(o => o.previewImage)
              const allColorSwatches = options.every(o => o.colorCode && !o.previewImage)
              return (
                <div key={groupName}>
                  {/* Group Header - matching reference: label left, selected value right */}
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-body font-bold text-[#1E293B] text-[11px] uppercase tracking-[0.12em]">{groupName}</h3>
                    <span className="text-[11px] text-[#6B7280] font-body">{selected?.optionLabel}</span>
                  </div>

                  {/* Swatch Grid */}
                  {hasImages && !allColorSwatches ? (
                    /* Visual image swatches for CASE/DIAL/BRACELET */
                    <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-2">
                      {options.map((option) => (
                        <button
                          key={option.id}
                          onClick={() => handleSelect(groupName, option.optionValue)}
                          className={`relative aspect-square rounded-lg border-2 overflow-hidden transition-all duration-150 ${
                            configuration[groupName] === option.optionValue
                              ? 'border-[#1E293B] shadow-md'
                              : 'border-[#E5E7EB] hover:border-[#CBD5E1]'
                          }`}
                          title={option.optionLabel}
                        >
                          {option.previewImage ? (
                            <img src={option.previewImage} alt={option.optionLabel} className="w-full h-full object-cover" />
                          ) : option.colorCode ? (
                            <div className="w-full h-full flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${option.colorCode}22, ${option.colorCode}44)` }}>
                              <div className="w-6 h-6 rounded-full border border-[#E5E7EB]" style={{ backgroundColor: option.colorCode }} />
                            </div>
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-[#F9FAFB]">
                              <span className="text-[8px] text-[#6B7280] text-center px-0.5 leading-tight">{option.optionLabel}</span>
                            </div>
                          )}
                          {/* Selected checkmark */}
                          {configuration[groupName] === option.optionValue && (
                            <div className="absolute top-1 left-1 w-4 h-4 bg-[#1E293B] rounded-full flex items-center justify-center">
                              <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  ) : allColorSwatches ? (
                    /* Pure color swatches for BEZEL/CROWN/CHAPTER RING */
                    <div className="flex flex-wrap gap-2">
                      {options.map((option) => (
                        <button
                          key={option.id}
                          onClick={() => handleSelect(groupName, option.optionValue)}
                          className={`group flex items-center gap-2 px-3 py-2 rounded-lg border transition-all duration-150 ${
                            configuration[groupName] === option.optionValue
                              ? 'border-[#1E293B] bg-[#F9FAFB]'
                              : 'border-[#E5E7EB] hover:border-[#CBD5E1]'
                          }`}
                          title={option.optionLabel}
                        >
                          {option.colorCode && (
                            <span className="w-5 h-5 rounded-full border border-[#E5E7EB] shrink-0" style={{ backgroundColor: option.colorCode }} />
                          )}
                          <span className="text-[11px] text-[#1E293B] font-body">{option.optionLabel}</span>
                          {Number(option.priceModifier) > 0 && (
                            <span className="text-[9px] text-[#D4AF37]">+${option.priceModifier}</span>
                          )}
                        </button>
                      ))}
                    </div>
                  ) : (
                    /* Text-only swatches for HANDSET/CASEBACK */
                    <div className="flex flex-wrap gap-2">
                      {options.map((option) => (
                        <button
                          key={option.id}
                          onClick={() => handleSelect(groupName, option.optionValue)}
                          className={`px-4 py-2 rounded-lg border text-[11px] font-body transition-all duration-150 ${
                            configuration[groupName] === option.optionValue
                              ? 'border-[#1E293B] bg-[#F9FAFB] font-semibold'
                              : 'border-[#E5E7EB] text-[#6B7280] hover:border-[#CBD5E1]'
                          }`}
                        >
                          {option.optionLabel}
                          {Number(option.priceModifier) > 0 && <span className="text-[#D4AF37] ml-1">+${option.priceModifier}</span>}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
            <p className="text-[9px] text-[#94A3B8] pt-2">Powered by kickflip</p>
          </div>

          {/* Right: Preview */}
          <div className="lg:sticky lg:top-20 lg:self-start">
            {/* Price & Actions */}
            <div className="flex items-center justify-between mb-3">
              <span className="text-lg font-body font-medium text-[#1E293B]">
                ${totalPrice.toFixed(2)} USD
              </span>
              <div className="flex gap-1">
                <button className="w-8 h-8 flex items-center justify-center text-[#9CA3AF] hover:text-[#1E293B] rounded-full hover:bg-[#F9FAFB]">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" /></svg>
                </button>
                <button className="w-8 h-8 flex items-center justify-center text-[#9CA3AF] hover:text-[#1E293B] rounded-full hover:bg-[#F9FAFB]">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
                </button>
              </div>
            </div>

            {/* Watch Preview */}
            <div className="bg-[#F9FAFB] rounded-xl p-6 flex items-center justify-center aspect-[4/5] max-h-[480px]">
              <img
                src={model.image || '/images/hero-watch.png'}
                alt={model.name}
                className="max-w-full max-h-full object-contain"
                style={{ filter: 'drop-shadow(0 12px 30px rgba(0,0,0,0.08))' }}
              />
            </div>

            {/* Navigation Dots */}
            <div className="flex items-center justify-center gap-1.5 mt-3">
              <span className="w-2 h-2 rounded-full bg-[#1E293B]" />
              <span className="w-2 h-2 rounded-full bg-[#CBD5E1]" />
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              disabled={addToCart.isPending || !model.inStock}
              className="mt-5 w-full bg-[#1E293B] text-white font-body font-medium text-[11px] uppercase tracking-[0.12em] py-3.5 rounded-full hover:bg-[#334155] transition-colors disabled:opacity-50"
            >
              {addToCart.isPending ? 'Adding...' : 'Add to cart'}
            </button>

            {/* Configuration Summary */}
            <div className="mt-4 space-y-1">
              {Object.entries(configuration).map(([group, value]) => {
                const opt = optionGroups[group]?.find(o => o.optionValue === value)
                return (
                  <div key={group} className="flex justify-between text-[10px]">
                    <span className="text-[#9CA3AF]">{group}</span>
                    <span className="text-[#1E293B] font-medium">{opt?.optionLabel ?? value}</span>
                  </div>
                )
              })}
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-[#E5E7EB]">
              <div className="text-center">
                <span className="text-lg">🇬🇧</span>
                <p className="text-[9px] font-body font-semibold uppercase tracking-wider text-[#1E293B] mt-1">Based in the UK</p>
                <p className="text-[8px] text-[#9CA3AF]">Independent London workshop</p>
              </div>
              <div className="text-center">
                <svg className="w-5 h-5 mx-auto text-[#60A5FA]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
                </svg>
                <p className="text-[9px] font-body font-semibold uppercase tracking-wider text-[#1E293B] mt-1">Premium Quality</p>
                <p className="text-[8px] text-[#9CA3AF]">904L Steel / Sapphire</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
