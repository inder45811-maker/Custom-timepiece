import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { trpc } from '@/providers/trpc'
import { Star, Check, ArrowRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  return (
    <div>
      <HeroSection />
      <TrustBadges />
      <BestSellersSection />
      <WhyChooseSection />
      <ReviewsSection />
      <CTASection />
    </div>
  )
}

function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#F9FAFB]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#D4AF37] mb-4">Custom Timepiece Workshop</p>
            <h1 className="font-display font-light text-[#111827] text-3xl sm:text-4xl md:text-5xl leading-[1.1] tracking-tight">
              BUY 2 OR MORE,<br />GET <strong className="font-medium">20% DISCOUNT</strong>
            </h1>
            <p className="mt-4 text-sm text-[#6B7280] leading-relaxed max-w-md">
              Design your dream watch from scratch. Choose your case, dial, bezel, and strap. Hand-assembled by professional watchmakers in London.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/configurator" className="inline-flex items-center gap-2 bg-[#111827] text-white text-xs font-medium uppercase tracking-[0.1em] px-8 py-3.5 rounded-full hover:bg-[#374151] transition-colors">
                Start Configuring <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link to="/shop" className="inline-flex items-center gap-2 border border-[#E5E7EB] text-[#111827] text-xs font-medium uppercase tracking-[0.1em] px-8 py-3.5 rounded-full hover:border-[#111827] transition-colors">
                Shop Collection
              </Link>
            </div>
          </div>
          <div className="relative flex justify-center">
            <img src="/images/hero-watch.png" alt="Luxury Watch" className="w-full max-w-[400px] object-contain" style={{ filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.1))' }} />
          </div>
        </div>
      </div>
    </section>
  )
}

function TrustBadges() {
  const badges = [
    { title: 'Free Express Shipping', desc: '5-10 business days', icon: 'truck' },
    { title: '2 Year Warranty', desc: 'Full coverage', icon: 'shield' },
    { title: 'ISO-Certified Durability', desc: '904L stainless steel', icon: 'award' },
    { title: '30-Day Returns', desc: 'Hassle free', icon: 'refresh' },
  ]
  return (
    <div className="border-y border-[#E5E7EB] bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {badges.map((b, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#F9FAFB] flex items-center justify-center shrink-0">
                {b.icon === 'truck' && <svg className="w-4 h-4 text-[#111827]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" /></svg>}
                {b.icon === 'shield' && <svg className="w-4 h-4 text-[#111827]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.17-.16-2.312-.46-3.405a12.082 12.082 0 00-3.16-5.441 12.082 12.082 0 00-5.44-3.16 11.959 11.959 0 00-3.405-.46h-.073z" /></svg>}
                {b.icon === 'award' && <svg className="w-4 h-4 text-[#111827]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" /></svg>}
                {b.icon === 'refresh' && <svg className="w-4 h-4 text-[#111827]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" /></svg>}
              </div>
              <div>
                <h4 className="text-[11px] font-medium text-[#111827]">{b.title}</h4>
                <p className="text-[9px] text-[#9CA3AF]">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function BestSellersSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { data: bestsellers } = trpc.product.getBestsellers.useQuery()
  const utils = trpc.useUtils()
  const addToCart = trpc.cart.add.useMutation({
    onSuccess: () => { utils.cart.getCount.invalidate(); utils.cart.get.invalidate() },
  })

  useEffect(() => {
    const el = ref.current
    if (!el) return
    gsap.fromTo(el.querySelectorAll('.bs-card'),
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 85%' } }
    )
  }, [bestsellers])

  const products = bestsellers ?? []

  return (
    <section ref={ref} className="py-12 sm:py-16">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display font-light text-[#111827] text-2xl sm:text-3xl">Best Sellers</h2>
          <Link to="/shop" className="text-xs font-medium text-[#6B7280] hover:text-[#111827] transition-colors flex items-center gap-1">
            View all <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.map((p) => (
            <div key={p.id} className="bs-card group">
              <Link to={`/product/${p.slug}`} className="block relative">
                <div className="aspect-square rounded-xl overflow-hidden bg-[#F9FAFB]">
                  <img src={p.image || '/images/hero-watch.png'} alt={p.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  {!p.inStock && <div className="absolute top-3 left-3 bg-[#111827] text-white text-[9px] font-medium uppercase tracking-wider px-2 py-0.5 rounded-sm">Sold out</div>}
                </div>
              </Link>
              <div className="mt-3">
                <Link to={`/product/${p.slug}`}><h3 className="text-sm font-medium text-[#111827] group-hover:underline">{p.name}</h3></Link>
                <div className="flex items-center gap-0.5 mt-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className={`w-2.5 h-2.5 ${i < Math.round(Number(p.rating)) ? 'text-[#111827] fill-[#111827]' : 'text-[#E5E7EB]'}`} />)}
                  <span className="text-[9px] text-[#9CA3AF] ml-0.5">({p.reviewCount})</span>
                </div>
                <div className="mt-1 flex items-center gap-1.5">
                  <span className="text-sm font-medium text-[#111827]">${Number(p.basePrice).toFixed(2)}</span>
                  {p.salePrice && <span className="text-xs text-[#9CA3AF] line-through">${Number(p.salePrice).toFixed(2)}</span>}
                </div>
                {p.inStock && (
                  <button onClick={() => addToCart.mutate({ productId: p.id, configuration: {}, quantity: 1 })} disabled={addToCart.isPending}
                    className="mt-2 w-full bg-[#111827] text-white text-[10px] font-medium uppercase tracking-wider py-2.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#374151] disabled:opacity-50">
                    {addToCart.isPending ? 'Adding...' : 'Add to cart'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function WhyChooseSection() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    gsap.fromTo(el.querySelectorAll('.why-item'),
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 85%' } }
    )
  }, [])

  const items = [
    { title: 'Customised Aesthetics', desc: 'From dials to bezels, each watch is uniquely crafted to reflect your style.' },
    { title: 'Legendary Reliability', desc: 'Powered by trusted Seiko movements known for durability and precision.' },
    { title: 'Affordable Luxury', desc: 'Luxury feel, without the luxury price tag—own something truly special.' },
    { title: 'Hand-Assembled', desc: 'Built by skilled hands, not mass-produced—quality you can feel.' },
    { title: 'Unmistakable Character', desc: 'Every piece is a conversation starter—no two watches are the same.' },
    { title: 'Built for Daily Wear', desc: 'Designed to handle daily life with style and confidence.' },
  ]

  return (
    <section ref={ref} className="py-12 sm:py-16 bg-[#F9FAFB]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <h2 className="font-display font-light text-[#111827] text-2xl sm:text-3xl text-center mb-3">Why Choose <strong className="font-medium">Custom Timepiece</strong>?</h2>
        <p className="text-center text-sm text-[#6B7280] max-w-lg mx-auto mb-10">Our Seiko Mods offer the perfect blend of mechanical reliability, artistic expression, and everyday wearability.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <div key={i} className="why-item flex items-start gap-3">
              <Check className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-medium text-[#111827]">{item.title}</h4>
                <p className="text-xs text-[#6B7280] mt-0.5 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ReviewsSection() {
  const { data: reviews } = trpc.review.getRecent.useQuery({ limit: 6 })
  const display = reviews && reviews.length > 0 ? reviews : [
    { userName: 'James R.', rating: 5, comment: 'This watch IS stunning — will be back. Customer service was great!' },
    { userName: 'Ryan Stephens', rating: 5, comment: 'Turned out better than expected will be buying again' },
    { userName: 'David K.', rating: 5, comment: 'Awesome watch, really impressed by the quality. Service as always is 5 star!' },
    { userName: 'Andrew M.', rating: 5, comment: 'Quality of this watch is unbelievable. Fast turn around too.' },
  ]

  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="text-xl font-medium text-[#111827]">4.94</span>
          <div className="flex">{[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-[#111827] fill-[#111827]" />)}</div>
          <span className="text-xs text-[#6B7280]">(234)</span>
        </div>
        <h2 className="font-display font-light text-[#111827] text-2xl sm:text-3xl text-center mb-8">Customers are saying</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {display.map((r, i) => (
            <div key={i} className="bg-[#F9FAFB] rounded-xl p-5">
              <div className="flex gap-0.5 mb-2">
                {[...Array(5)].map((_, j) => <Star key={j} className={`w-3 h-3 ${j < (r.rating ?? 5) ? 'text-[#111827] fill-[#111827]' : 'text-[#E5E7EB]'}`} />)}
              </div>
              <p className="text-xs text-[#374151] leading-relaxed mb-3">&ldquo;{r.comment}&rdquo;</p>
              <p className="text-xs font-medium text-[#111827]">{r.userName}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTASection() {
  return (
    <section className="py-12 sm:py-16 bg-[#111827]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 text-center">
        <h2 className="font-display font-light text-white text-2xl sm:text-3xl mb-3">Ready to Build Your Dream Watch?</h2>
        <p className="text-sm text-[#9CA3AF] max-w-md mx-auto mb-6">Start with our configurator and customize every detail to create a timepiece that is uniquely yours.</p>
        <Link to="/configurator" className="inline-flex items-center gap-2 bg-white text-[#111827] text-xs font-medium uppercase tracking-[0.1em] px-8 py-3.5 rounded-full hover:bg-[#F3F4F6] transition-colors">
          Launch Configurator <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  )
}
