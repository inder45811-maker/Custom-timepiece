import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router'
import { trpc } from '@/providers/trpc'
import { ChevronDown, ChevronUp, ShoppingBag, ArrowLeft, Check } from 'lucide-react'

export default function ConfiguratorModel() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const { data: model, isLoading } = trpc.configurator.getModel.useQuery(
    { slug: slug ?? '' },
    { enabled: !!slug }
  )

  const [configuration, setConfiguration] = useState<Record<string, string>>({})
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({})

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

  // Initialize with defaults
  useEffect(() => {
    if (model?.optionGroups) {
      const defaults: Record<string, string> = {}
      const open: Record<string, boolean> = {}
      Object.entries(model.optionGroups).forEach(([group, options], i) => {
        if (options[0]) {
          defaults[group] = options[0].optionValue
        }
        open[group] = i === 0
      })
      setConfiguration(defaults)
      setOpenGroups(open)
    }
  }, [model])

  const totalPrice = priceData?.totalPrice ?? Number(model?.basePrice ?? 0)

  const handleSelectOption = (group: string, value: string) => {
    setConfiguration(prev => ({ ...prev, [group]: value }))
  }

  const toggleGroup = (group: string) => {
    setOpenGroups(prev => ({ ...prev, [group]: !prev[group] }))
  }

  const handleAddToCart = () => {
    if (!model) return
    addToCart.mutate({
      productId: model.id,
      configuration,
      quantity: 1,
    })
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!model) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-display font-semibold text-[#0B1426]">Model not found</h2>
          <button onClick={() => navigate('/configurator')} className="mt-4 text-[#D4AF37] hover:underline">
            Back to Configurator
          </button>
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
    sortOrder: number
  }>>

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-[#0B1426] py-8">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate('/configurator')}
            className="flex items-center gap-2 text-[#94A3B8] hover:text-white transition-colors text-sm mb-4"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Models
          </button>
          <h1 className="font-display font-semibold text-white" style={{ fontSize: 'clamp(24px, 3.5vw, 40px)' }}>
            {model.name}
          </h1>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Preview */}
          <div className="lg:sticky lg:top-[120px] lg:self-start">
            <div className="bg-[#F1F5F9] rounded-2xl p-8 flex items-center justify-center aspect-square">
              <img
                src={model.image || '/images/hero-watch.png'}
                alt={model.name}
                className="max-w-full max-h-full object-contain"
                style={{ filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.15))' }}
              />
            </div>
            {/* Configuration summary */}
            <div className="mt-6 p-4 bg-[#F1F5F9] rounded-xl">
              <h4 className="font-body font-semibold text-[#0B1426] text-sm mb-2">Your Configuration</h4>
              <div className="space-y-1">
                {Object.entries(configuration).map(([group, value]) => {
                  const option = optionGroups[group]?.find(o => o.optionValue === value)
                  return (
                    <div key={group} className="flex justify-between text-xs">
                      <span className="text-[#94A3B8]">{group}</span>
                      <span className="text-[#0B1426] font-medium">{option?.optionLabel ?? value}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right: Options */}
          <div className="space-y-4">
            {Object.entries(optionGroups).map(([groupName, options]) => (
              <div key={groupName} className="border border-[#CBD5E1]/50 rounded-xl overflow-hidden">
                <button
                  onClick={() => toggleGroup(groupName)}
                  className="w-full flex items-center justify-between p-4 hover:bg-[#F1F5F9]/50 transition-colors"
                >
                  <div className="text-left">
                    <span className="font-body font-semibold text-[#0B1426] text-sm">{groupName}</span>
                    <span className="text-[#94A3B8] text-xs ml-2">
                      {optionGroups[groupName]?.find(o => o.optionValue === configuration[groupName])?.optionLabel}
                    </span>
                  </div>
                  {openGroups[groupName] ? (
                    <ChevronUp className="w-4 h-4 text-[#94A3B8]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#94A3B8]" />
                  )}
                </button>
                {openGroups[groupName] && (
                  <div className="p-4 pt-0 border-t border-[#CBD5E1]/30">
                    <div className="grid grid-cols-2 gap-2 mt-3">
                      {options.map((option) => (
                        <button
                          key={option.id}
                          onClick={() => handleSelectOption(groupName, option.optionValue)}
                          className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border text-left transition-all duration-200 text-sm ${
                            configuration[groupName] === option.optionValue
                              ? 'border-[#D4AF37] bg-[#D4AF37]/5'
                              : 'border-[#CBD5E1]/60 hover:border-[#94A3B8]'
                          }`}
                        >
                          {option.colorCode && (
                            <span
                              className="w-4 h-4 rounded-full border border-[#CBD5E1]/50 shrink-0"
                              style={{ backgroundColor: option.colorCode }}
                            />
                          )}
                          <span className="text-[#0B1426] font-medium text-xs truncate">{option.optionLabel}</span>
                          {Number(option.priceModifier) > 0 && (
                            <span className="text-[#D4AF37] text-[10px] ml-auto shrink-0">+${option.priceModifier}</span>
                          )}
                          {Number(option.priceModifier) < 0 && (
                            <span className="text-emerald-600 text-[10px] ml-auto shrink-0">${option.priceModifier}</span>
                          )}
                          {configuration[groupName] === option.optionValue && (
                            <Check className="w-3 h-3 text-[#D4AF37] ml-auto shrink-0" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky Price Bar */}
      <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-[#CBD5E1]/50 py-4 px-4 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-40">
        <div className="max-w-[1280px] mx-auto flex items-center justify-between">
          <div>
            <p className="text-[#94A3B8] text-xs">Total Price</p>
            <p className="text-[#0B1426] font-body font-bold text-xl">${totalPrice.toFixed(2)} USD</p>
          </div>
          <button
            onClick={handleAddToCart}
            disabled={addToCart.isPending || !model.inStock}
            className="flex items-center gap-2 bg-[#D4AF37] text-[#0B1426] font-body font-semibold text-sm uppercase tracking-wider px-8 py-3.5 rounded-lg hover:bg-[#E5C158] transition-all disabled:opacity-50"
          >
            <ShoppingBag className="w-4 h-4" />
            {addToCart.isPending ? 'Adding...' : 'ADD TO CART'}
          </button>
        </div>
      </div>
    </div>
  )
}
