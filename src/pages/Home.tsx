import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { trpc } from '@/providers/trpc'
import { Star, ArrowRight, Palette, Shield, Gem, Hammer, Sparkles, Watch } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  return (
    <div>
      <HeroSection />
      <CollectionsSection />
      <WhyChooseSection />
      <BestSellersSection />
      <ReviewsSection />
    </div>
  )
}

// ========== HERO SECTION ==========
function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const card = cardRef.current
    const text = textRef.current
    if (!section || !card || !text) return

    // Card entrance
    gsap.fromTo(card,
      { scale: 0.9, rotateY: -20, opacity: 0 },
      { scale: 1, rotateY: 0, opacity: 1, duration: 1.2, ease: 'power3.out', delay: 0.3 }
    )

    // Text entrance
    gsap.fromTo(text.querySelectorAll('.hero-animate'),
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out', delay: 0.5 }
    )

    // Mouse tilt effect
    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const maxRotation = 15
      const percentX = (e.clientX - centerX) / (window.innerWidth / 2)
      const percentY = (e.clientY - centerY) / (window.innerHeight / 2)

      card.style.transform = `rotateX(${-percentY * maxRotation}deg) rotateY(${percentX * maxRotation}deg)`

      const specular = card.querySelector('.specular-overlay') as HTMLElement
      if (specular) {
        specular.style.background = `linear-gradient(${135 + percentX * 20}deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.1) ${50 + percentX * 30}%, rgba(255,255,255,0) 100%)`
      }
    }

    const handleMouseLeave = () => {
      card.style.transform = 'rotateX(0deg) rotateY(0deg)'
    }

    window.addEventListener('mousemove', handleMouseMove)
    card.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      card.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[calc(100vh-101px)] flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0B1426 0%, #0F1D3A 50%, #162544 100%)' }}
    >
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)', filter: 'blur(80px)' }} />
        <div className="absolute bottom-1/4 right-1/3 w-[400px] h-[400px] rounded-full opacity-5" style={{ background: 'radial-gradient(circle, #94A3B8 0%, transparent 70%)', filter: 'blur(60px)' }} />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div ref={textRef} className="order-2 lg:order-1 text-center lg:text-left">
            <p className="hero-animate text-[11px] font-body font-medium tracking-[0.2em] uppercase text-[#D4AF37] mb-4">
              Bespoke Watchmaking
            </p>
            <h1 className="hero-animate font-display font-bold text-white leading-[0.95] tracking-[-0.03em]" style={{ fontSize: 'clamp(40px, 7vw, 80px)' }}>
              BUILD YOUR<br />DREAM WATCH
            </h1>
            <p className="hero-animate mt-6 text-[#94A3B8] font-body text-base leading-relaxed max-w-md mx-auto lg:mx-0">
              Customize every detail. From case to dial to strap — craft a timepiece as unique as you are. Hand-assembled with premium movements.
            </p>
            <div className="hero-animate mt-8">
              <Link
                to="/configurator"
                className="inline-flex items-center gap-3 bg-[#D4AF37] text-[#0B1426] font-body font-semibold text-sm uppercase tracking-wider px-8 py-4 rounded-lg hover:bg-[#E5C158] transition-all duration-200 hover:-translate-y-0.5"
              >
                Start Configuring
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* 3D Watch Card */}
          <div className="order-1 lg:order-2 flex justify-center" style={{ perspective: '1000px' }}>
            <div
              ref={cardRef}
              className="relative w-[260px] h-[380px] sm:w-[300px] sm:h-[440px] lg:w-[320px] lg:h-[480px] rounded-3xl flex items-center justify-center"
              style={{
                transformStyle: 'preserve-3d',
                background: 'rgba(255,255,255,0.03)',
                backdropFilter: 'blur(8px)',
                boxShadow: '0 25px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(212,175,55,0.1)',
                transition: 'transform 0.1s ease-out',
                willChange: 'transform',
              }}
            >
              <img
                src="/images/hero-watch.png"
                alt="Luxury Watch"
                className="w-[85%] h-[85%] object-contain"
                style={{ filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.4))' }}
              />
              <div
                className="specular-overlay absolute inset-0 rounded-3xl pointer-events-none"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0) 100%)',
                  transition: 'background 0.1s ease-out',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ========== COLLECTIONS SECTION ==========
function CollectionsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { data: categories } = trpc.category.list.useQuery()

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const cards = section.querySelectorAll('.collection-card')
    gsap.fromTo(cards,
      { y: 60, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 80%', toggleActions: 'play none none none' }
      }
    )
  }, [categories])

  const defaultCollections = [
    { name: 'GMT Mods', slug: 'gmt-mods', image: '/images/collection-gmt.jpg' },
    { name: 'SeikoJust Mods', slug: 'seikojust-mods', image: '/images/collection-seikojust.jpg' },
    { name: 'Seitona Mods', slug: 'seitona-mods', image: '/images/collection-seitona.jpg' },
    { name: 'Nautiko Mods', slug: 'nautiko-mods', image: '/images/collection-nautiko.jpg' },
    { name: 'SeikoDweller Mods', slug: 'seikodweller-mods', image: '/images/collection-dweller.jpg' },
    { name: 'Santeiko Mods', slug: 'santeiko-mods', image: '/images/collection-santeiko.jpg' },
    { name: 'Day-Date Mods', slug: 'daydate-mods', image: '/images/collection-daydate.jpg' },
    { name: 'Oak Mods', slug: 'oak-mods', image: '/images/collection-oak.jpg' },
  ]

  const collections = categories?.map(c => ({
    name: c.name,
    slug: c.slug,
    image: c.image || `/images/collection-${c.slug}.jpg`,
  })) ?? defaultCollections

  return (
    <section ref={sectionRef} className="bg-[#F1F5F9] py-24">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-[11px] font-body font-medium tracking-[0.2em] uppercase text-[#D4AF37] mb-3">
            Seiko Mod
          </p>
          <h2 className="font-display font-semibold text-[#0B1426]" style={{ fontSize: 'clamp(24px, 3.5vw, 40px)' }}>
            COLLECTIONS
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {collections.map((collection, i) => (
            <Link
              key={i}
              to={`/shop?category=${collection.slug}`}
              className="collection-card group relative aspect-square rounded-2xl overflow-hidden"
            >
              <img
                src={collection.image}
                alt={collection.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1426]/90 via-[#0B1426]/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="font-body font-semibold text-white text-sm text-center">{collection.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

// ========== WHY CHOOSE SECTION ==========
function WhyChooseSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const cards = section.querySelectorAll('.why-card')
    gsap.fromTo(cards,
      { y: 40, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out',
        scrollTrigger: { trigger: section, start: 'top 75%', toggleActions: 'play none none none' }
      }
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
    <section ref={sectionRef} className="bg-[#0B1426] py-28">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display font-semibold text-white" style={{ fontSize: 'clamp(24px, 3.5vw, 40px)' }}>
            Why Choose <span className="text-[#D4AF37]">CUSTOM TIMEPIECE</span>?
          </h2>
          <p className="mt-4 text-[#94A3B8] font-body text-base max-w-xl mx-auto">
            Our Seiko Mods offer the perfect blend of mechanical reliability, artistic expression, and everyday wearability.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="why-card bg-[#162544] border border-[#D4AF37]/10 rounded-2xl p-8">
              <f.icon className="w-10 h-10 text-[#D4AF37] mb-4" />
              <h3 className="font-body font-semibold text-white text-lg mb-2">{f.title}</h3>
              <p className="text-[#94A3B8] font-body text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ========== BEST SELLERS SECTION ==========
function BestSellersSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { data: bestsellers } = trpc.product.getBestsellers.useQuery()
  const utils = trpc.useUtils()
  const addToCart = trpc.cart.add.useMutation({
    onSuccess: () => {
      utils.cart.getCount.invalidate()
      utils.cart.get.invalidate()
    },
  })

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const cards = section.querySelectorAll('.product-card')
    gsap.fromTo(cards,
      { y: 50, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 80%', toggleActions: 'play none none none' }
      }
    )
  }, [bestsellers])

  return (
    <section ref={sectionRef} className="bg-white py-24">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display font-semibold text-[#0B1426] text-center mb-12" style={{ fontSize: 'clamp(24px, 3.5vw, 40px)' }}>
          BEST SELLERS
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {bestsellers?.map((product) => (
            <div key={product.id} className="product-card group">
              <Link to={`/product/${product.slug}`} className="block">
                <div className="relative aspect-square rounded-xl overflow-hidden bg-[#F1F5F9]">
                  <img
                    src={product.image || '/images/hero-watch.png'}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {!product.inStock && (
                    <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
                      <span className="bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full">Sold Out</span>
                    </div>
                  )}
                </div>
              </Link>
              <div className="mt-4">
                <Link to={`/product/${product.slug}`}>
                  <h3 className="font-body font-semibold text-[#0B1426] text-sm group-hover:text-[#D4AF37] transition-colors">
                    {product.name}
                  </h3>
                </Link>
                <div className="flex items-center gap-1 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-3 h-3 ${i < Math.round(Number(product.rating)) ? 'text-[#D4AF37] fill-[#D4AF37]' : 'text-[#CBD5E1]'}`} />
                  ))}
                  <span className="text-xs text-[#94A3B8] ml-1">({product.reviewCount})</span>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <span className="font-body font-bold text-[#0B1426] text-base">
                    ${Number(product.basePrice).toFixed(2)} USD
                  </span>
                  {product.salePrice && (
                    <span className="text-sm text-[#94A3B8] line-through">
                      ${Number(product.salePrice).toFixed(2)} USD
                    </span>
                  )}
                </div>
                {product.inStock && (
                  <button
                    onClick={() => addToCart.mutate({ productId: product.id, configuration: {}, quantity: 1 })}
                    disabled={addToCart.isPending}
                    className="mt-3 w-full bg-[#0B1426] text-white font-body font-medium text-xs uppercase tracking-wider py-3 rounded-lg hover:bg-[#162544] transition-colors disabled:opacity-50"
                  >
                    {addToCart.isPending ? 'Adding...' : 'Add to Cart'}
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

// ========== REVIEWS SECTION ==========
function ReviewsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { data: reviews } = trpc.review.getRecent.useQuery({ limit: 6 })

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const cards = section.querySelectorAll('.review-card')
    gsap.fromTo(cards,
      { x: -30, opacity: 0 },
      {
        x: 0, opacity: 1, duration: 0.6, stagger: 0.2, ease: 'power2.out',
        scrollTrigger: { trigger: section, start: 'top 80%', toggleActions: 'play none none none' }
      }
    )
  }, [reviews])

  const defaultReviews = [
    { userName: 'James R.', rating: 5, comment: 'This watch IS stunning — will be back. Customer service was great, so pleased with the whole process.' },
    { userName: 'Ryan Stephens', rating: 5, comment: 'Turned out better than expected will be buying again' },
    { userName: 'David K.', rating: 5, comment: 'Awesome watch, really impressed by the quality. Weight is great and has all the desired features.' },
    { userName: 'Andrew M.', rating: 5, comment: 'Quality of this watch is unbelievable. Service is also top notch. Quick response and fast delivery.' },
  ]

  const displayReviews = reviews && reviews.length > 0 ? reviews.slice(0, 4) : defaultReviews

  return (
    <section ref={sectionRef} className="bg-[#F1F5F9] py-24">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="text-2xl font-body font-bold text-[#0B1426]">4.94</span>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-[#D4AF37] fill-[#D4AF37]" />
              ))}
            </div>
            <span className="text-sm text-[#94A3B8]">(234) Verified</span>
          </div>
          <h2 className="font-display font-semibold text-[#0B1426]" style={{ fontSize: 'clamp(24px, 3.5vw, 40px)' }}>
            Customers are saying
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayReviews.map((review, i) => (
            <div key={i} className="review-card bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className={`w-3.5 h-3.5 ${j < (review.rating ?? 5) ? 'text-[#D4AF37] fill-[#D4AF37]' : 'text-[#CBD5E1]'}`} />
                ))}
              </div>
              <p className="text-[#1E293B] font-body text-sm italic leading-relaxed mb-4">
                &ldquo;{review.comment}&rdquo;
              </p>
              <p className="text-[#0B1426] font-body font-semibold text-sm">{review.userName}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
