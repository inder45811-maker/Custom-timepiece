import { useState, useMemo } from 'react'
import { useParams, useNavigate, Link } from 'react-router'
import { trpc } from '@/providers/trpc'
import { fallbackProducts } from '@/data/fallback'

const COMPONENT_LAYERS = {
  case: { silver: '/images/layers2/case_silver.png', rosegold: '/images/layers2/case_rosegold.png' },
  bezel: { black: '/images/layers2/bezel_black.png' },
  dial: { black: '/images/layers2/dial_black.png', blue: '/images/layers2/dial_blue.png', green: '/images/layers2/dial_green.png', gold: '/images/layers2/dial_gold.png' },
  strap: { silver: '/images/layers2/strap_silver.png', rosegold: '/images/layers2/strap_rosegold.png' },
} as const

type ComponentKey = keyof typeof COMPONENT_LAYERS

const CONFIG_STEPS = [
  { id: 'case', name: 'Case', options: [{ id: 'silver', label: 'Silver' }, { id: 'rosegold', label: 'Rose Gold' }] },
  { id: 'bezel', name: 'Bezel', options: [{ id: 'black', label: 'Black' }] },
  { id: 'dial', name: 'Dial', options: [{ id: 'black', label: 'Black' }, { id: 'blue', label: 'Blue' }, { id: 'green', label: 'Green' }, { id: 'gold', label: 'Gold' }] },
  { id: 'bracelet', name: 'Bracelet', options: [{ id: 'silver', label: 'Silver' }, { id: 'rosegold', label: 'Rose Gold' }] },
  { id: 'hands', name: 'Hands', options: [{ id: 'silver', label: 'Silver' }] },
  { id: 'secondHand', name: 'Second Hand', options: [{ id: 'silver', label: 'Silver' }] },
  { id: 'subdialHands', name: 'Subdial Hands', options: [{ id: 'silver', label: 'Silver' }] },
] as const

export default function ConfiguratorModel() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()

  const fallbackModel = useMemo(() => fallbackProducts.find(p => p.slug === slug), [slug])
  const { data: apiModel } = trpc.configurator.getModel.useQuery({ slug: slug ?? '' }, { enabled: !!slug })

  const model = useMemo(() => {
    if (apiModel) return { id: apiModel.id, name: apiModel.name, slug: apiModel.slug, basePrice: String(apiModel.basePrice), salePrice: apiModel.salePrice ? String(apiModel.salePrice) : undefined, image: apiModel.image || '/images/hero-watch.png', inStock: true }
    if (fallbackModel) return { id: fallbackModel.id, name: fallbackModel.name, slug: fallbackModel.slug, basePrice: fallbackModel.basePrice, salePrice: fallbackModel.salePrice, image: fallbackModel.image || '/images/hero-watch.png', inStock: fallbackModel.inStock }
    return null
  }, [apiModel, fallbackModel])

  const [selections, setSelections] = useState<Record<string, string>>({ case: 'silver', bezel: 'black', dial: 'black', bracelet: 'silver', hands: 'silver', secondHand: 'silver', subdialHands: 'silver' })
  const [currentStep, setCurrentStep] = useState(0)

  const step = CONFIG_STEPS[currentStep]
  const totalSteps = CONFIG_STEPS.length

  const handleSelect = (optionId: string) => setSelections(prev => ({ ...prev, [step.id]: optionId }))
  const handleNext = () => { if (currentStep < totalSteps - 1) setCurrentStep(p => p + 1) }
  const handleBack = () => { if (currentStep > 0) setCurrentStep(p => p - 1) }
  const selectedLabel = step.options.find(o => o.id === selections[step.id])?.label || step.options[0].label

  // Layer URLs
  const caseUrl = COMPONENT_LAYERS.case[selections.case as keyof typeof COMPONENT_LAYERS.case]
  const bezelUrl = COMPONENT_LAYERS.bezel[selections.bezel as keyof typeof COMPONENT_LAYERS.bezel]
  const dialUrl = COMPONENT_LAYERS.dial[selections.dial as keyof typeof COMPONENT_LAYERS.dial]
  const strapUrl = COMPONENT_LAYERS.strap[selections.bracelet as keyof typeof COMPONENT_LAYERS.strap]

  const basePrice = Number(model?.basePrice ?? 0)
  const salePrice = model?.salePrice ? Number(model.salePrice) : undefined

  const utils = trpc.useUtils()
  const addToCart = trpc.cart.add.useMutation({
    onSuccess: () => { utils.cart.getCount.invalidate(); utils.cart.get.invalidate(); navigate('/cart') },
  })

  if (!model) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <h2 className="text-lg font-semibold text-black">Model not found</h2>
          <Link to="/configurator" className="mt-3 text-sm text-gray-500 hover:underline inline-block">Back to Configurator</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white min-h-screen flex flex-col">
      {/* ===== TOP BAR ===== */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 shrink-0">
        <div>
          <h1 className="text-base font-medium text-black">{model.name}</h1>
          <div className="flex items-center gap-2">
            <span className="text-base text-black">${basePrice.toFixed(2)}</span>
            {salePrice && <span className="text-sm text-gray-400 line-through">${salePrice.toFixed(2)}</span>}
          </div>
        </div>
        <button
          onClick={() => addToCart.mutate({ productId: model.id, configuration: selections, quantity: 1 })}
          disabled={addToCart.isPending}
          className="bg-black text-white text-xs font-medium uppercase tracking-wider px-5 py-2.5 rounded-full hover:bg-gray-800 transition-colors disabled:opacity-50"
        >
          {addToCart.isPending ? 'Adding...' : 'Add to cart'}
        </button>
      </div>

      {/* ===== LAYERED WATCH PREVIEW ===== */}
      <div className="flex items-center justify-center py-6 px-4 bg-white shrink-0">
        <div className="relative" style={{ width: '220px', height: '340px' }}>
          {/* Strap dimensions - narrow vertical strip */}
          {(() => {
            const strapW = 64
            const strapH = 90
            const centerX = 110
            return (
              <>
                {/* Top strap */}
                <img
                  src={strapUrl}
                  alt="top strap"
                  className="absolute object-cover transition-all duration-300 pointer-events-none"
                  style={{ left: `${centerX - strapW / 2}px`, top: '0px', width: `${strapW}px`, height: `${strapH}px`, zIndex: 1 }}
                />
                {/* Bottom strap */}
                <img
                  src={strapUrl}
                  alt="bottom strap"
                  className="absolute object-cover transition-all duration-300 pointer-events-none"
                  style={{ left: `${centerX - strapW / 2}px`, bottom: '0px', width: `${strapW}px`, height: `${strapH}px`, zIndex: 1, transform: 'rotate(180deg)', transformOrigin: 'center' }}
                />
              </>
            )
          })()}

          {/* Circular watch body — ALL layers at same position and size */}
          {(() => {
            const watchSize = 180
            const centerX = 110
            const centerY = 170
            const left = centerX - watchSize / 2
            const top = centerY - watchSize / 2
            return (
              <>
                {/* Case (z=2) */}
                <img src={caseUrl} alt="case" className="absolute object-contain transition-all duration-300 pointer-events-none" style={{ left: `${left}px`, top: `${top}px`, width: `${watchSize}px`, height: `${watchSize}px`, zIndex: 2 }} />
                {/* Dial (z=3) */}
                <img src={dialUrl} alt="dial" className="absolute object-contain transition-all duration-300 pointer-events-none" style={{ left: `${left}px`, top: `${top}px`, width: `${watchSize}px`, height: `${watchSize}px`, zIndex: 3 }} />
                {/* Bezel (z=4) */}
                <img src={bezelUrl} alt="bezel" className="absolute object-contain transition-all duration-300 pointer-events-none" style={{ left: `${left}px`, top: `${top}px`, width: `${watchSize}px`, height: `${watchSize}px`, zIndex: 4 }} />
              </>
            )
          })()}
        </div>
      </div>

      {/* ===== CONFIGURATOR PANEL ===== */}
      <div className="flex-1 bg-[#F5F5F3] rounded-t-3xl px-4 pt-5 pb-2">
        <div className="mb-3">
          <h2 className="text-xl font-medium text-black">{step.name}</h2>
          <p className="text-sm text-gray-500">{selectedLabel}</p>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-3 -mx-4 px-4 scrollbar-hide">
          {step.options.map(option => {
            const isSelected = selections[step.id] === option.id
            const previewUrl = COMPONENT_LAYERS[step.id as ComponentKey]?.[option.id as never]
            return (
              <button
                key={option.id}
                onClick={() => handleSelect(option.id)}
                className={`flex-shrink-0 w-[68px] h-[68px] rounded-full overflow-hidden border-2 transition-all bg-gray-100 flex items-center justify-center ${isSelected ? 'border-black ring-2 ring-black/10' : 'border-gray-200 hover:border-gray-400'}`}
              >
                {previewUrl ? (
                  <img src={previewUrl} alt={option.label} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-[10px] text-gray-500 text-center leading-tight px-1">{option.label}</span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* ===== BOTTOM NAV ===== */}
      <div className="bg-white border-t border-gray-100 px-4 py-3 flex items-center justify-between shrink-0">
        <button onClick={handleBack} disabled={currentStep === 0} className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-colors ${currentStep === 0 ? 'border-gray-200 text-gray-300 cursor-not-allowed' : 'border-gray-400 text-gray-600 hover:border-black hover:text-black'}`}>
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <div className="text-sm font-medium text-gray-500"><span className="text-black">{currentStep + 1}</span><span className="mx-1">/</span><span>{totalSteps}</span></div>
        <button onClick={handleNext} disabled={currentStep === totalSteps - 1} className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${currentStep === totalSteps - 1 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-black text-white hover:bg-gray-800'}`}>
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
        </button>
      </div>
    </div>
  )
}
