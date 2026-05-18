import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { trpc } from '@/providers/trpc'
import { Star, Palette, Shield, Gem, Hammer, Sparkles, Watch } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  return (
    <div className="bg-white">
      <HeroSection />
      <TrustBadge />
      <CollectionsSection />
      <WhyChooseSection />
      <ReviewsSection />
      <BestSellersSection />
    </div>
  )
}

/* ===== HERO ===== */
function HeroSection() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    gsap.fromTo(el.querySelectorAll('.hero-in'),
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out', delay: 0.2 }
    )
  }, [])

  return (
    <section ref={ref} className="relative bg-white overflow-hidden">
      {/* Hero Image / Video Placeholder */}
      <div className="relative w-full aspect-[2.35/1] max-h-[70vh] overflow-hidden">
        <img
          src="/images/hero-watch.png"
          alt="Build Your Dream Watch"
          className="w-full h-full object-contain bg-[#F5F5F0]"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-4">
            <h1 className="hero-in font-display font-bold text-[#1E293B]" style={{ fontSize: 'clamp(32px, 6vw, 72px)', lineHeight: 1, letterSpacing: '-0.02em' }}>
              BUILD YOUR DREAM WATCH
            </h1>
            <div className="hero-in mt-8">
              <Link
                to="/configurator"
                className="inline-flex items-center gap-2 bg-[#1E293B] text-white font-body font-semibold text-[11px] uppercase tracking-[0.2em] px-10 py-4 rounded-full hover:bg-[#334155] transition-colors duration-200"
              >
                Configurator
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ===== TRUST BADGE ===== */
function TrustBadge() {
  return (
    <div className="py-6 border-b border-[#E5E7EB]">
      <div className="max-w-[1200px] mx-auto px-4 flex items-center justify-center gap-3 flex-wrap">
        <span className="text-sm font-body font-bold text-[#1E293B]">1K+ Happy Modders</span>
        <div className="flex items-center gap-0.5">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-4 h-4 text-[#1E293B] fill-[#1E293B]" />
          ))}
        </div>
        <span className="text-sm font-body text-[#1E293B]">Excellent 4.5</span>
      </div>
    </div>
  )
}

/* ===== COLLECTIONS ===== */
function CollectionsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { data: categories } = trpc.category.list.useQuery()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const cards = el.querySelectorAll('.coll-card')
    gsap.fromTo(cards,
      { y: 50, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 85%' }
      }
    )
  }, [categories])

  const collections = [
    { name: 'GMT Mods', slug: 'gmt-mods', image: '/images/collection-gmt.jpg' },
    { name: 'SeikoJust Mods', slug: 'seikojust-mods', image: '/images/collection-seikojust.jpg' },
    { name: 'Seitona Mods', slug: 'seitona-mods', image: '/images/collection-seitona.jpg' },
    { name: 'Nautiko Mods', slug: 'nautiko-mods', image: '/images/collection-nautiko.jpg' },
    { name: 'SeikoDweller Mods', slug: 'seikodweller-mods', image: '/images/collection-dweller.jpg' },
    { name: 'Santeiko Mods', slug: 'santeiko-mods', image: '/images/collection-santeiko.jpg' },
    { name: 'Day-Date Mods', slug: 'daydate-mods', image: '/images/collection-daydate.jpg' },
    { name: 'Oak Mods', slug: 'oak-mods', image: '/images/collection-oak.jpg' },
  ]

  return (
    <section ref={ref} className="py-16">
      <div className="max-w-[1200px] mx-auto px-4">
        <p className="text-[10px] font-body font-medium tracking-[0.2em] uppercase text-[#94A3B8] mb-2">Seiko Mod</p>
        <h2 className="font-display font-semibold text-[#1E293B] text-3xl mb-8">COLLECTIONS</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {collections.map((c, i) => (
            <Link
              key={i}
              to={`/shop?category=${c.slug}`}
              className="coll-card group block rounded-lg overflow-hidden"
            >
              <div className="aspect-square overflow-hidden bg-[#F9FAFB]">
                <img src={c.image} alt={c.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <h3 className="mt-3 text-sm font-body font-medium text-[#1E293B] text-center">{c.name}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ===== WHY CHOOSE ===== */
function WhyChooseSection() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const cards = el.querySelectorAll('.why-card')
    gsap.fromTo(cards,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 80%' } }
    )
  }, [])

  const features = [
    { icon: Palette, title: 'Customised Aesthetics', desc: 'From dials to bezels, each watch is uniquely crafted to reflect your style.' },
    { icon: Shield, title: 'Legendary Reliability', desc: 'Powered by trusted Seiko movements known for durability and precision.' },
    { icon: Gem, title: 'Affordable Luxury', desc: 'Luxury feel, without the luxury price tag—own something truly special.' },
    { icon: Hammer, title: 'Hand-Assembled', desc: 'Built by skilled hands, not mass-produced—quality you can feel.' },
    { icon: Sparkles, title: 'Unmistakable Character', desc: 'Every piece is a conversation starter—no two watches are the same.' },
    { icon: Watch, title: 'Built for Daily Wear', desc: 'Designed to handle daily life with style and confidence, from work to weekend.' },
  ]

  return (
    <section ref={ref} className="py-16">
      <div className="max-w-[1200px] mx-auto px-4">
        <h2 className="font-display font-semibold text-[#1E293B] text-2xl mb-10 text-center">
          Why Choose <span className="font-bold">CUSTOM TIMEPIECE</span>?
        </h2>
        <p className="text-center text-[#6B7280] text-sm max-w-lg mx-auto mb-12 -mt-6">
          Our Seiko Mods offer the perfect blend of mechanical reliability, artistic expression, and everyday wearability.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="why-card text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-[#F9FAFB] rounded-lg flex items-center justify-center">
                <f.icon className="w-5 h-5 text-[#1E293B]" />
              </div>
              <h3 className="font-body font-semibold text-[#1E293B] text-sm mb-2">{f.title}</h3>
              <p className="text-[#6B7280] font-body text-xs leading-relaxed max-w-xs mx-auto">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ===== REVIEWS ===== */
function ReviewsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { data: reviews } = trpc.review.getRecent.useQuery({ limit: 6 })

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const cards = el.querySelectorAll('.review-card')
    gsap.fromTo(cards,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 85%' } }
    )
  }, [reviews])

  const defaultReviews = [
    { userName: 'James R.', productName: 'Seamaster Mod - 007 Edition', rating: 5, comment: 'This watch IS stunning — will be back. Customer service was great, so pleased with the whole process. Thanks Custom Timepiece!' },
    { userName: 'Ryan Stephens', productName: 'GMT Mod - Bruce Wayne Edition', rating: 5, comment: 'Turned out better than expected will be buying again' },
    { userName: 'Antonio P.', productName: 'Seitona Mod Rose Gold', rating: 5, comment: 'Im very happy with my purchase the watch have fantastic quality and meeting all my requirements configuration very nice packed fast delivery' },
    { userName: 'David K.', productName: 'SeikoJust Mod - Roman Grey', rating: 5, comment: 'Awesome watch, really impressed by the quality. Weight is great and has all the desired features. Service as always is 5 star!' },
  ]

  const display = reviews && reviews.length > 0 ? reviews.slice(0, 4) : defaultReviews

  return (
    <section ref={ref} className="py-16 border-t border-[#E5E7EB]">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="flex items-center justify-center gap-2 mb-8">
          <span className="text-2xl font-body font-bold text-[#1E293B]">4.94</span>
          <div className="flex">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 text-[#1E293B] fill-[#1E293B]" />)}
          </div>
          <span className="text-sm text-[#6B7280]">(234) Verified</span>
        </div>
        <h2 className="font-display font-semibold text-[#1E293B] text-2xl text-center mb-8">Customers are saying</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {display.map((r, i) => (
            <div key={i} className="review-card bg-[#F9FAFB] rounded-xl p-5">
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className={`w-3 h-3 ${j < (r.rating ?? 5) ? 'text-[#1E293B] fill-[#1E293B]' : 'text-[#CBD5E1]'}`} />
                ))}
              </div>
              <p className="text-[#1E293B] font-body text-xs leading-relaxed mb-3">&ldquo;{r.comment}&rdquo;</p>
              <p className="text-[#1E293B] font-body font-semibold text-xs">{r.userName}</p>
              {(r as { productName?: string }).productName && (
                <p className="text-[#94A3B8] text-[10px] mt-0.5">{(r as { productName?: string }).productName}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ===== BEST SELLERS ===== */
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
    const cards = el.querySelectorAll('.bs-card')
    gsap.fromTo(cards,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 85%' } }
    )
  }, [bestsellers])

  const products = bestsellers ?? []

  return (
    <section ref={ref} className="py-16 border-t border-[#E5E7EB]">
      <div className="max-w-[1200px] mx-auto px-4">
        <h2 className="font-display font-semibold text-[#1E293B] text-2xl mb-8">BEST SELLERS</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.map((p) => (
            <div key={p.id} className="bs-card group">
              <Link to={`/product/${p.slug}`} className="block relative">
                <div className="aspect-square rounded-lg overflow-hidden bg-[#F9FAFB] relative">
                  <img src={p.image || '/images/hero-watch.png'} alt={p.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  {/* Slideshow arrows around image */}
                  <div className="absolute inset-0 pointer-events-none">
                    <svg className="absolute top-3 left-3 w-6 h-6 text-[#1E293B]/20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M9 14L4 9l5-5" />
                    </svg>
                    <svg className="absolute top-3 right-3 w-6 h-6 text-[#1E293B]/20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M15 14l5-5-5-5" />
                    </svg>
                    <svg className="absolute bottom-3 left-3 w-6 h-6 text-[#1E293B]/20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M9 18l-5-5 5-5" />
                    </svg>
                    <svg className="absolute bottom-3 right-3 w-6 h-6 text-[#1E293B]/20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M15 18l5-5-5-5" />
                    </svg>
                  </div>
                  {!p.inStock && (
                    <div className="absolute top-3 left-3">
                      <span className="bg-[#1E293B] text-white text-[9px] font-medium uppercase tracking-wider px-2 py-1 rounded-sm">Sold out</span>
                    </div>
                  )}
                </div>
              </Link>
              <div className="mt-3">
                <Link to={`/product/${p.slug}`}>
                  <h3 className="font-body font-medium text-[#1E293B] text-xs group-hover:underline">{p.name}</h3>
                </Link>
                <div className="flex items-center gap-1 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-2.5 h-2.5 ${i < Math.round(Number(p.rating)) ? 'text-[#1E293B] fill-[#1E293B]' : 'text-[#CBD5E1]'}`} />
                  ))}
                  <span className="text-[10px] text-[#6B7280] ml-0.5">({p.reviewCount})</span>
                </div>
                <div className="mt-1">
                  {p.salePrice ? (
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-body font-medium text-[#1E293B]">${Number(p.basePrice).toFixed(2)} USD</span>
                      <span className="text-xs text-[#9CA3AF] line-through">${Number(p.salePrice).toFixed(2)} USD</span>
                    </div>
                  ) : (
                    <span className="text-sm font-body font-medium text-[#1E293B]">${Number(p.basePrice).toFixed(2)} USD</span>
                  )}
                </div>
                {p.inStock && (
                  <button
                    onClick={() => addToCart.mutate({ productId: p.id, configuration: {}, quantity: 1 })}
                    disabled={addToCart.isPending}
                    className="mt-2 w-full bg-[#1E293B] text-white font-body font-medium text-[10px] uppercase tracking-wider py-2.5 rounded-full hover:bg-[#334155] transition-colors opacity-0 group-hover:opacity-100"
                  >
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
