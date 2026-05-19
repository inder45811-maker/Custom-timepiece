import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router'
import { trpc } from '@/providers/trpc'
import { Home, ChevronDown, ChevronUp, Clock, Truck, Check } from 'lucide-react'

export default function ConfiguratorModel() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const { data: model, isLoading } = trpc.configurator.getModel.useQuery(
    { slug: slug ?? '' },
    { enabled: !!slug }
  )
  const { data: upgradesList } = trpc.upgrade.getByProduct.useQuery(
    { productId: model?.id ?? 0 },
    { enabled: !!model?.id }
  )

  const [configuration, setConfiguration] = useState<Record<string, string>>({})
  const [selectedUpgrades, setSelectedUpgrades] = useState<number[]>([])
  const [popularOpen, setPopularOpen] = useState(true)
  const [accordions, setAccordions] = useState<Record<string, boolean>>({})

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

  useEffect(() => {
    if (model?.optionGroups) {
      const defaults: Record<string, string> = {}
      Object.entries(model.optionGroups).forEach(([group, options]) => {
        if (options[0]) defaults[group] = options[0].optionValue
      })
      setConfiguration(defaults)
    }
  }, [model])

  const basePrice = priceData?.totalPrice ?? Number(model?.basePrice ?? 0)
  const upgradesTotal = (upgradesList ?? [])
    .filter(u => selectedUpgrades.includes(u.id))
    .reduce((sum, u) => sum + Number(u.basePrice), 0)
  const totalPrice = basePrice + upgradesTotal

  const handleSelect = (group: string, value: string) => {
    setConfiguration(prev => ({ ...prev, [group]: value }))
  }

  const toggleUpgrade = (id: number) => {
    setSelectedUpgrades(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  const toggleAccordion = (key: string) => {
    setAccordions(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const handleAddToCart = () => {
    if (!model) return
    const upgradesConfig: Record<number, boolean> = {}
    selectedUpgrades.forEach(id => { upgradesConfig[id] = true })
    addToCart.mutate({
      productId: model.id,
      configuration,
      quantity: 1,
    })
  }

  // Calculate estimated delivery (7-10 business days from now)
  const now = new Date()
  const deliveryStart = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)
  const deliveryEnd = new Date(now.getTime() + 10 * 24 * 60 * 60 * 1000)
  const formatDate = (d: Date) => d.toLocaleDateString('en-US', { day: 'numeric', month: 'long' })

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#111827] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!model) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-lg font-semibold text-[#111827]">Model not found</h2>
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
    previewImage: string | null
    colorCode: string | null
  }>>

  const popularUpgrades = (upgradesList ?? []).filter(u => u.isPopular)
  const features = [
    'Premium look & without luxury price',
    'Hand-assembled by professionals',
    '1-Year warranty + Worldwide express shipping',
  ]

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-[11px] text-[#9CA3AF] mb-6">
          <Link to="/" className="flex items-center hover:text-[#111827] transition-colors"><Home className="w-3 h-3" /></Link>
          <span>/</span>
          <span className="hover:text-[#111827] transition-colors">Collections</span>
          <span>/</span>
          <Link to="/configurator" className="hover:text-[#111827] transition-colors">Configurator</Link>
          <span>/</span>
          <span className="text-[#111827]">{model.name}</span>
        </nav>

        {/* ===== PRODUCT LAYOUT ===== */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* LEFT: Image */}
          <div className="order-1">
            <div className="relative bg-[#F9FAFB] rounded-xl p-6 sm:p-10 flex items-center justify-center aspect-[4/5] max-h-[560px]">
              {/* Decorative curved arrows around image */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.08]" viewBox="0 0 400 500" fill="none">
                <path d="M50 250 A150 200 0 1 1 350 250" stroke="#D4AF37" strokeWidth="2" strokeDasharray="8 4" />
                <path d="M350 250 L340 240 M350 250 L340 260" stroke="#D4AF37" strokeWidth="2" />
              </svg>
              <img
                src={model.image || '/images/hero-watch.png'}
                alt={model.name}
                className="relative z-10 max-w-full max-h-full object-contain"
                style={{ filter: 'drop-shadow(0 16px 40px rgba(0,0,0,0.08))' }}
              />
            </div>
            {/* Dots */}
            <div className="flex items-center justify-center gap-1.5 mt-3">
              <span className="w-2 h-2 rounded-full bg-[#111827]" />
              <span className="w-2 h-2 rounded-full bg-[#E5E7EB]" />
            </div>
          </div>

          {/* RIGHT: Product Info */}
          <div className="order-2 space-y-5">
            {/* Title & Price */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
              <h1 className="font-display font-light text-[#111827] text-2xl sm:text-3xl tracking-tight">
                {model.name}
              </h1>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-lg font-medium text-[#111827]">${totalPrice.toFixed(2)}</span>
                <span className="text-sm text-[#9CA3AF] line-through">${(Number(model.basePrice) * 1.3).toFixed(2)}</span>
              </div>
            </div>

            {/* Popular Upgrades Accordion */}
            {popularUpgrades.length > 0 && (
              <div className="border border-[#E5E7EB] rounded-xl overflow-hidden">
                <button
                  onClick={() => setPopularOpen(!popularOpen)}
                  className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-[#F9FAFB] transition-colors"
                >
                  <span className="text-sm font-medium text-[#111827]">Popular upgrades</span>
                  {popularOpen ? <ChevronUp className="w-4 h-4 text-[#9CA3AF]" /> : <ChevronDown className="w-4 h-4 text-[#9CA3AF]" />}
                </button>
                {popularOpen && (
                  <div className="px-4 pb-3 space-y-2 border-t border-[#E5E7EB]">
                    {popularUpgrades.map((upgrade) => (
                      <label key={upgrade.id} className="flex items-start gap-3 py-2 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={selectedUpgrades.includes(upgrade.id)}
                          onChange={() => toggleUpgrade(upgrade.id)}
                          className="mt-0.5 w-4 h-4 rounded border-[#E5E7EB] text-[#111827] focus:ring-[#111827] focus:ring-offset-0"
                        />
                        <div className="flex-1">
                          <span className="text-sm text-[#111827] group-hover:text-[#6B7280] transition-colors">{upgrade.name}</span>
                          <p className="text-[10px] text-[#9CA3AF]">{upgrade.description}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-sm font-medium text-[#111827]">${Number(upgrade.basePrice).toFixed(2)}</span>
                          {upgrade.salePrice && <span className="text-xs text-[#9CA3AF] line-through ml-1">${Number(upgrade.salePrice).toFixed(2)}</span>}
                        </div>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Configuration swatches */}
            <div className="space-y-4">
              {Object.entries(optionGroups).map(([groupName, options]) => {
                const selected = options.find(o => o.optionValue === configuration[groupName])
                return (
                  <div key={groupName}>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-[11px] font-medium uppercase tracking-wider text-[#111827]">{groupName}</h3>
                      <span className="text-[11px] text-[#6B7280]">{selected?.optionLabel}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {options.map((option) => (
                        <button
                          key={option.id}
                          onClick={() => handleSelect(groupName, option.optionValue)}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs transition-all ${
                            configuration[groupName] === option.optionValue
                              ? 'border-[#111827] bg-[#F9FAFB] font-medium'
                              : 'border-[#E5E7EB] text-[#6B7280] hover:border-[#D1D5DB]'
                          }`}
                        >
                          {option.previewImage ? (
                            <img src={option.previewImage} alt="" className="w-6 h-6 rounded object-cover" />
                          ) : option.colorCode ? (
                            <span className="w-4 h-4 rounded-full border border-[#E5E7EB] shrink-0" style={{ backgroundColor: option.colorCode }} />
                          ) : null}
                          <span>{option.optionLabel}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>

            {/* ADD TO CART */}
            <button
              onClick={handleAddToCart}
              disabled={addToCart.isPending || !model.inStock}
              className="w-full bg-[#111827] text-white font-medium text-xs uppercase tracking-[0.12em] py-4 rounded-full hover:bg-[#374151] transition-colors disabled:opacity-50"
            >
              {addToCart.isPending ? 'Adding...' : 'ADD TO CART'}
            </button>

            {/* Process Timeline */}
            <div className="flex items-center gap-2 py-2">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-[#DCFCE7] flex items-center justify-center">
                  <Check className="w-4 h-4 text-[#16A34A]" />
                </div>
                <span className="text-[9px] text-[#6B7280] mt-1 text-center leading-tight">Parts in<br/>stock</span>
              </div>
              <div className="flex-1 h-0.5 bg-[#E5E7EB] -mt-4" />
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-[#F3F4F6] flex items-center justify-center">
                  <Clock className="w-4 h-4 text-[#6B7280]" />
                </div>
                <span className="text-[9px] text-[#6B7280] mt-1 text-center leading-tight">Assembly<br/>workshop</span>
              </div>
              <div className="flex-1 h-0.5 bg-[#E5E7EB] -mt-4" />
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-[#F3F4F6] flex items-center justify-center">
                  <Truck className="w-4 h-4 text-[#6B7280]" />
                </div>
                <span className="text-[9px] text-[#6B7280] mt-1 text-center leading-tight">Delivery</span>
              </div>
            </div>

            {/* Estimated Delivery */}
            <p className="text-[11px] text-[#6B7280]">
              Estimated delivery date: <strong className="text-[#111827]">{formatDate(deliveryStart)} - {formatDate(deliveryEnd)} {deliveryEnd.getFullYear()}</strong>
            </p>

            {/* Description */}
            <p className="text-sm text-[#374151] leading-relaxed">
              {model.description || model.shortDescription}
            </p>

            {/* Feature List */}
            <ul className="space-y-2">
              {features.map((f, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-[#374151]">
                  <Check className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            {/* Expandable Accordion Sections */}
            <div className="border-t border-[#E5E7EB]">
              {/* Description */}
              <div className="border-b border-[#E5E7EB]">
                <button onClick={() => toggleAccordion('desc')} className="w-full flex items-center justify-between py-3 text-left">
                  <span className="flex items-center gap-2 text-sm text-[#111827]">
                    <svg className="w-4 h-4 text-[#9CA3AF]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" /></svg>
                    Description
                  </span>
                  {accordions['desc'] ? <ChevronUp className="w-4 h-4 text-[#9CA3AF]" /> : <ChevronDown className="w-4 h-4 text-[#9CA3AF]" />}
                </button>
                {accordions['desc'] && (
                  <div className="pb-4 text-sm text-[#374151] leading-relaxed">
                    <p>This {model.name} is a fully customizable Seiko Mod watch built to your exact specifications. Hand-assembled by our expert watchmakers in London using premium components including <strong>904L stainless steel cases</strong>, <strong>sapphire crystals</strong>, and <strong>reliable Seiko automatic movements</strong>.</p>
                    <p className="mt-2">Each watch is individually tested for water resistance and accuracy before shipping. Our watches combine the legendary reliability of Seiko movements with luxury-inspired designs at a fraction of the cost.</p>
                  </div>
                )}
              </div>

              {/* Components */}
              <div className="border-b border-[#E5E7EB]">
                <button onClick={() => toggleAccordion('components')} className="w-full flex items-center justify-between py-3 text-left">
                  <span className="flex items-center gap-2 text-sm text-[#111827]">
                    <svg className="w-4 h-4 text-[#9CA3AF]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l4.25-4.25a4.5 4.5 0 00-6.36-6.36L4.5 9.17a4.5 4.5 0 006.36 6.36l1.5-1.5M16.5 19.5l2.25-2.25M19.5 16.5l-2.25 2.25" /></svg>
                    Components and materials
                  </span>
                  {accordions['components'] ? <ChevronUp className="w-4 h-4 text-[#9CA3AF]" /> : <ChevronDown className="w-4 h-4 text-[#9CA3AF]" />}
                </button>
                {accordions['components'] && (
                  <div className="pb-4 space-y-1">
                    {[
                      ['Movement', 'Seiko NH35 / NH36 Automatic'],
                      ['Crystal', 'Flat Sapphire Crystal'],
                      ['Case Material', '904L Stainless Steel (316L optional)'],
                      ['Case Diameter', '40mm - 41mm (model dependent)'],
                      ['Lug Width', '20mm'],
                      ['Lume', 'BGW9 Swiss Super-LumiNova'],
                      ['Water Resistance', '100m / 10ATM'],
                      ['Crown', 'Screw-down'],
                    ].map(([label, value]) => (
                      <div key={label} className="flex justify-between py-1 text-xs border-b border-[#F3F4F6]">
                        <span className="text-[#6B7280]">{label}</span>
                        <span className="text-[#111827] font-medium">{value}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Shipping */}
              <div className="border-b border-[#E5E7EB]">
                <button onClick={() => toggleAccordion('shipping')} className="w-full flex items-center justify-between py-3 text-left">
                  <span className="flex items-center gap-2 text-sm text-[#111827]">
                    <Truck className="w-4 h-4 text-[#9CA3AF]" />
                    Shipping & Returns
                  </span>
                  {accordions['shipping'] ? <ChevronUp className="w-4 h-4 text-[#9CA3AF]" /> : <ChevronDown className="w-4 h-4 text-[#9CA3AF]" />}
                </button>
                {accordions['shipping'] && (
                  <div className="pb-4 text-sm text-[#374151] leading-relaxed space-y-2">
                    <p>We ship worldwide via <strong>DHL Express</strong>. All orders include full tracking and insurance.</p>
                    <p>Processing time: <strong>7-10 business days</strong> (hand assembly)</p>
                    <p>Shipping time: <strong>5-10 business days</strong></p>
                    <p>We offer a <strong>30-day hassle-free return policy</strong>. If you're not completely satisfied, return your watch in its original condition for a full refund.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
