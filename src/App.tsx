import { useEffect, useState } from 'react'
import { MotionConfig, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import Lenis from 'lenis'
import NumberFlow from '@number-flow/react'
import { Toaster, toast } from 'sonner'
import {
  ArrowRight,
  Calendar,
  Check,
  Compass,
  HelpCircle,
  Home,
  Sparkles,
  Ticket,
} from 'lucide-react'

import { EVENTS, FAQS, HOURS, ZONES } from './data/venue'
import { cn, formatUsd } from './lib/utils'
import { ParallaxBand } from './components/ParallaxBand'

import { Button } from './components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './components/ui/accordion'
import { Slider } from './components/ui/slider'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './components/ui/dialog'

import { BlurFade } from './components/motion/blur-fade'
import { TextAnimate } from './components/motion/text-animate'
import { ShimmerButton } from './components/motion/shimmer-button'
import { ScrollProgress } from './components/motion/scroll-progress'
import { Dock, DockIcon } from './components/motion/dock'
import { Lens } from './components/motion/lens'
import { MagicCard } from './components/motion/magic-card'
import { CardBody, CardContainer, CardItem } from './components/motion/3d-card'

/**
 * Centered minimal editorial shell with generous left/right empty margins
 * on a plain calm background. Everything drifts subtly like a living space.
 */
export function App() {
  const prefersReduced = useReducedMotion()
  const [selectedZones, setSelectedZones] = useState<string[]>(['vr', 'saloon', 'bowling'])
  const [guests, setGuests] = useState([6])
  const [dayType, setDayType] = useState<'weekday' | 'weekend'>('weekend')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [dialogNote, setDialogNote] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [confirmed, setConfirmed] = useState<string | null>(null)

  const { scrollYProgress } = useScroll()
  const subtleDrift = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [0, -28])

  useEffect(() => {
    if (prefersReduced) return
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [prefersReduced])

  const scrollToId = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' })
  }

  const toggleZone = (id: string) => {
    const zone = ZONES.find((z) => z.id === id)
    setSelectedZones((prev) => {
      const exists = prev.includes(id)
      const next = exists ? prev.filter((x) => x !== id) : [...prev, id]
      if (zone) {
        if (exists) {
          toast(`Removed ${zone.short}`)
        } else {
          toast.success(`Added ${zone.short}`, {
            description: next.length >= 3 ? '15% bundle active' : undefined,
          })
        }
      }
      return next
    })
  }

  const openReserve = (note = '') => {
    setDialogNote(note)
    setConfirmed(null)
    setError('')
    setDialogOpen(true)
  }

  const guestCount = guests[0]
  const activeItems = ZONES.filter((z) => selectedZones.includes(z.id))
  const mult = dayType === 'weekend' ? 1.15 : 1
  const subtotal = Math.round(activeItems.reduce((s, z) => s + z.price, 0) * guestCount * mult)
  const hasBundle = activeItems.length >= 3
  const discount = hasBundle ? Math.round(subtotal * 0.15) : 0
  const total = subtotal - discount

  const submitBooking = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return setError('Please enter your name.')
    if (!email.includes('@')) return setError('Please enter a valid email.')
    setError('')
    const ref = `GL-${Math.floor(1000 + Math.random() * 9000)}`
    setConfirmed(ref)
    toast.success(`Hold saved (${ref})`)
  }

  return (
    <MotionConfig reducedMotion="user">
      {/* Plain calm background framing wide left/right empty margins */}
      <div className="min-h-screen bg-[#F7F5F0] text-[#1C1C1A]">
        <Toaster position="top-center" richColors />
        <ScrollProgress className="h-[2px] bg-gradient-to-r from-[#233D30] via-[#4A8066] to-[#C27B32]" />

        {/* Minimal centered frosted header inside wide margins */}
        <header className="fixed inset-x-0 top-0 z-40 px-6 pt-4 sm:px-12">
          <div className="frosted-nav mx-auto flex h-[56px] max-w-[920px] items-center justify-between rounded-full px-5">
            <a
              href="#top"
              translate="no"
              className="font-display text-[17px] font-extrabold tracking-[-0.03em] text-[#1C1C1A]"
            >
              GO.Land
            </a>
            <nav aria-label="Primary" className="hidden items-center gap-6 text-[13.5px] font-medium text-[#52504A] sm:flex">
              <a href="#zones" className="hover:text-[#1C1C1A]">Zones</a>
              <a href="#pass" className="hover:text-[#1C1C1A]">Pass</a>
              <a href="#events" className="hover:text-[#1C1C1A]">Events</a>
              <a href="#faq" className="hover:text-[#1C1C1A]">Visit</a>
            </nav>
            <Button size="sm" onClick={() => openReserve()}>
              Reserve
            </Button>
          </div>
        </header>

        {/* Centered architectural column with wide empty left & right space */}
        <main id="top" className="mx-auto max-w-[960px] px-6 pb-32 pt-28 sm:px-10 sm:pt-32">
          {/* 1. Centered Live Parallax Frame + Minimal Frosted Centerpiece */}
          <section className="text-center">
            <div className="live-float mx-auto max-w-[680px]">
              <TextAnimate
                as="h1"
                by="word"
                animation="blurInUp"
                duration={0.65}
                once
                className="font-display text-[clamp(2.3rem,5vw,3.9rem)] font-extrabold leading-[1.03] tracking-[-0.04em] text-[#1C1C1A]"
              >
                Play together in warm daylight.
              </TextAnimate>
              <p className="mx-auto mt-4 max-w-[46ch] text-[16px] leading-[1.6] text-[#5A5750]">
                Free-roam VR, two-story laser tag, maple bowling, and upstairs events.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <ShimmerButton
                  onClick={() => openReserve()}
                  background="#233D30"
                  shimmerColor="#F4C98A"
                  shimmerDuration="2.8s"
                  className="h-11 px-6 text-[14.5px] font-semibold text-[#F7F5F0]"
                >
                  <span className="inline-flex items-center gap-2">
                    Reserve
                    <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </ShimmerButton>
                <Button variant="outline" onClick={() => scrollToId('pass')}>
                  Build Pass
                </Button>
              </div>
            </div>

            {/* Contained living parallax hero window (leaves wide blank space on both sides) */}
            <motion.div
              style={{ y: subtleDrift }}
              className="mt-14 overflow-hidden rounded-[28px] border border-white/80 shadow-[0_30px_70px_-28px_rgba(20,26,23,0.22)]"
            >
              <ParallaxBand
                image="./images/vr-arena.jpg"
                alt="GO.Land VR Arena"
                strength={48}
                priority
                className="aspect-[16/9]"
              >
                <div className="flex h-full items-end justify-center p-6 sm:p-10">
                  <div className="frosted-light live-float-delayed inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-full px-6 py-3 text-[13.5px] font-semibold text-[#1C1C1A]">
                    <span>4 Zones</span>
                    <span className="text-[#1C1C1A]/25" aria-hidden="true">|</span>
                    <span>2-Story Laser Tag</span>
                    <span className="text-[#1C1C1A]/25" aria-hidden="true">|</span>
                    <span>Open 10:00+</span>
                  </div>
                </div>
              </ParallaxBand>
            </motion.div>
          </section>

          {/* 2. Minimal Centered Zones Switcher (Radix Tabs + Lens + 3D tilt) */}
          <section id="zones" className="scroll-mt-28 py-28 text-center">
            <BlurFade inView>
              <TextAnimate
                as="h2"
                by="word"
                animation="blurInUp"
                once
                className="font-display text-[clamp(1.8rem,3.4vw,2.5rem)] font-extrabold tracking-[-0.035em] text-[#1C1C1A]"
              >
                Inside the lodge.
              </TextAnimate>
            </BlurFade>

            <Tabs defaultValue="vr" className="mt-8">
              <TabsList className="mx-auto flex-wrap justify-center">
                {ZONES.map((z) => (
                  <TabsTrigger key={z.id} value={z.id}>
                    {z.short}
                  </TabsTrigger>
                ))}
              </TabsList>

              {ZONES.map((z) => {
                const added = selectedZones.includes(z.id)
                return (
                  <TabsContent key={z.id} value={z.id} className="mt-8">
                    <CardContainer containerClassName="py-0" className="w-full">
                      <CardBody className="live-float h-auto w-full overflow-hidden rounded-[26px] border border-[#1C1C1A]/8 bg-white shadow-[0_24px_60px_-28px_rgba(20,26,23,0.16)]">
                        <CardItem translateZ={18} className="w-full">
                          <Lens zoomFactor={1.4} lensSize={170} ariaLabel={`Zoom ${z.name}`}>
                            <img
                              src={z.image}
                              alt={z.name}
                              className="live-drift aspect-[16/9] w-full object-cover"
                            />
                          </Lens>
                        </CardItem>
                        <div className="flex flex-col items-center gap-4 px-6 py-8 sm:px-10">
                          <CardItem translateZ={24}>
                            <h3 className="font-display text-[24px] font-bold tracking-[-0.025em] text-[#1C1C1A]">
                              {z.name}
                            </h3>
                          </CardItem>
                          <p className="max-w-[52ch] text-[15px] leading-[1.6] text-[#5A5750]">
                            {z.description}
                          </p>
                          <div className="flex flex-wrap items-center justify-center gap-4 pt-2 text-[14px] text-[#5A5750]">
                            <span className="font-display text-[20px] font-bold text-[#1C1C1A]">
                              {formatUsd(z.price)}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{z.duration} min</span>
                            <span aria-hidden="true">·</span>
                            <span>{z.capacity}</span>
                          </div>
                          <Button
                            size="sm"
                            variant={added ? 'outline' : 'default'}
                            onClick={() => toggleZone(z.id)}
                            className="mt-2"
                          >
                            {added ? 'In Pass' : 'Add to Pass'}
                          </Button>
                        </div>
                      </CardBody>
                    </CardContainer>
                  </TabsContent>
                )
              })}
            </Tabs>
          </section>

          {/* 3. Contained Living Parallax Window — Saloon */}
          <section className="py-12">
            <div className="overflow-hidden rounded-[28px] border border-white/80 shadow-[0_30px_70px_-28px_rgba(20,26,23,0.2)]">
              <ParallaxBand
                image="./images/saloon-laser-tag.jpg"
                alt="Western Saloon Laser Tag"
                strength={60}
                className="aspect-[16/9]"
              >
                <div className="flex h-full items-center justify-center p-6">
                  <div className="frosted-light live-float max-w-[380px] rounded-[24px] px-7 py-6 text-center">
                    <h2 className="font-display text-[22px] font-bold tracking-[-0.025em] text-[#1C1C1A]">
                      Two-Story Saloon Tag
                    </h2>
                    <p className="mt-2 text-[14px] leading-[1.55] text-[#3F3D38]">
                      Timber balconies, oak barrels, warm lanterns.
                    </p>
                  </div>
                </div>
              </ParallaxBand>
            </div>
          </section>

          {/* 4. Minimal Centered Pass Table (plain clean box, center-aligned) */}
          <section id="pass" className="scroll-mt-28 py-28">
            <BlurFade inView className="text-center">
              <TextAnimate
                as="h2"
                by="word"
                animation="blurInUp"
                once
                className="font-display text-[clamp(1.8rem,3.4vw,2.5rem)] font-extrabold tracking-[-0.035em] text-[#1C1C1A]"
              >
                Build your pass.
              </TextAnimate>
              <p className="mt-2.5 text-[15px] text-[#5A5750]">
                Pick 3+ zones for 15% off.
              </p>
            </BlurFade>

            <BlurFade inView delay={0.08} className="mx-auto mt-10 max-w-[640px]">
              <MagicCard
                gradientSize={240}
                gradientFrom="#233D30"
                gradientTo="#C27B32"
                gradientColor="#DCE6DF"
                gradientOpacity={0.3}
                className="rounded-[28px] border border-[#1C1C1A]/10 bg-white p-7 sm:p-9"
              >
                <div className="flex justify-center">
                  <Tabs value={dayType} onValueChange={(v) => setDayType(v as 'weekday' | 'weekend')}>
                    <TabsList>
                      <TabsTrigger value="weekday">Weekday</TabsTrigger>
                      <TabsTrigger value="weekend">Weekend</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {ZONES.map((z) => {
                    const checked = selectedZones.includes(z.id)
                    return (
                      <button
                        key={z.id}
                        type="button"
                        aria-pressed={checked}
                        onClick={() => toggleZone(z.id)}
                        className={cn(
                          'flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition-transform duration-150 active:scale-[0.98]',
                          checked
                            ? 'border-[#233D30] bg-[#233D30]/6'
                            : 'border-[#1C1C1A]/10 bg-[#FAF9F7]'
                        )}
                      >
                        <div>
                          <span className="block font-display text-[14.5px] font-bold text-[#1C1C1A]">{z.short}</span>
                          <span className="text-[12.5px] text-[#5A5750]">{formatUsd(z.price)}</span>
                        </div>
                        <span
                          aria-hidden="true"
                          className={cn(
                            'flex h-5 w-5 items-center justify-center rounded-full border',
                            checked ? 'border-[#233D30] bg-[#233D30] text-white' : 'border-[#1C1C1A]/20'
                          )}
                        >
                          {checked && <Check size={12} />}
                        </span>
                      </button>
                    )
                  })}
                </div>

                <div className="mt-7 border-t border-[#1C1C1A]/8 pt-6">
                  <div className="mb-3 flex items-center justify-between text-[14px]">
                    <label htmlFor="guest-slider" className="font-semibold text-[#5A5750]">
                      Guests
                    </label>
                    <span className="font-display text-[18px] font-bold text-[#1C1C1A]">
                      <NumberFlow value={guestCount} />
                    </span>
                  </div>
                  <Slider
                    id="guest-slider"
                    value={guests}
                    onValueChange={setGuests}
                    min={1}
                    max={30}
                    step={1}
                    aria-label="Guests"
                  />
                </div>

                <div className="mt-8 border-t border-dashed border-[#1C1C1A]/15 pt-6 text-center">
                  <div className="flex items-baseline justify-center gap-3">
                    <NumberFlow
                      value={total}
                      format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
                      className="font-display text-[46px] font-extrabold leading-none tracking-[-0.04em] text-[#233D30] tabular-nums"
                    />
                    {hasBundle && (
                      <span className="rounded-full bg-[#C27B32]/15 px-2.5 py-1 text-[12px] font-semibold text-[#9A5B1A]">
                        -{formatUsd(discount)}
                      </span>
                    )}
                  </div>
                  <ShimmerButton
                    disabled={activeItems.length === 0}
                    onClick={() => openReserve('Custom Group Pass')}
                    background="#233D30"
                    shimmerColor="#F4C98A"
                    className="mt-6 h-12 w-full text-[15px] font-semibold text-[#F7F5F0]"
                  >
                    Reserve Pass
                  </ShimmerButton>
                </div>
              </MagicCard>
            </BlurFade>
          </section>

          {/* 5. Contained Living Parallax Window — Bowling & Events */}
          <section id="events" className="scroll-mt-28 py-12">
            <div className="overflow-hidden rounded-[28px] border border-white/80 shadow-[0_30px_70px_-28px_rgba(20,26,23,0.2)]">
              <ParallaxBand
                image="./images/events-mezzanine.jpg"
                alt="Upstairs event mezzanine overlooking bowling lanes"
                strength={54}
                className="aspect-[16/9]"
              >
                <div className="flex h-full items-center justify-center p-6">
                  <div className="frosted-light live-float-delayed max-w-[420px] rounded-[24px] p-6 text-center">
                    <h2 className="font-display text-[22px] font-bold tracking-[-0.025em] text-[#1C1C1A]">
                      Mezzanine Events
                    </h2>
                    <Tabs defaultValue="birthday" className="mt-4">
                      <TabsList className="justify-center">
                        {EVENTS.map((ev) => (
                          <TabsTrigger key={ev.id} value={ev.id} className="px-3 py-1.5 text-[12.5px]">
                            {ev.label}
                          </TabsTrigger>
                        ))}
                      </TabsList>
                      {EVENTS.map((ev) => (
                        <TabsContent key={ev.id} value={ev.id} className="mt-3 text-[13.5px] text-[#3F3D38]">
                          <strong className="font-display text-[#1C1C1A]">From {formatUsd(ev.price)}</strong> · {ev.duration} · {ev.guests}
                        </TabsContent>
                      ))}
                    </Tabs>
                    <Button size="sm" className="mt-4" onClick={() => openReserve('Event Mezzanine')}>
                      Request Date
                    </Button>
                  </div>
                </div>
              </ParallaxBand>
            </div>
          </section>

          {/* 6. Minimal Centered Visit & FAQ */}
          <section id="faq" className="scroll-mt-28 py-28">
            <div className="mx-auto max-w-[640px]">
              <BlurFade inView className="text-center">
                <h2 className="font-display text-[clamp(1.75rem,3vw,2.3rem)] font-extrabold tracking-[-0.03em] text-[#1C1C1A]">
                  Visit &amp; FAQ.
                </h2>
                <div className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[13.5px] text-[#5A5750]">
                  {HOURS.map((h) => (
                    <span key={h.days}>
                      <strong className="text-[#1C1C1A]">{h.days}</strong> {h.time}
                    </span>
                  ))}
                </div>
              </BlurFade>

              <Accordion type="single" collapsible className="mt-10">
                {FAQS.map((f, i) => (
                  <AccordionItem key={f.q} value={`item-${i}`}>
                    <AccordionTrigger>{f.q}</AccordionTrigger>
                    <AccordionContent>{f.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>

          <footer className="border-t border-[#1C1C1A]/8 pt-8 text-center text-[13px] text-[#6E6A61]">
            <span translate="no" className="font-display font-bold text-[#1C1C1A]">GO.Land</span> · © {new Date().getFullYear()}
          </footer>
        </main>

        {/* Magic UI Floating Dock */}
        <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center px-4">
          <Dock
            iconSize={38}
            iconMagnification={54}
            iconDistance={100}
            className="frosted-nav pointer-events-auto mt-0 h-[56px] gap-1 rounded-full px-2.5"
          >
            <DockIcon className="text-[#1C1C1A] hover:bg-white/80">
              <button type="button" aria-label="Top" onClick={() => scrollToId('top')} className="flex h-full w-full items-center justify-center rounded-full">
                <Home size={18} />
              </button>
            </DockIcon>
            <DockIcon className="text-[#1C1C1A] hover:bg-white/80">
              <button type="button" aria-label="Zones" onClick={() => scrollToId('zones')} className="flex h-full w-full items-center justify-center rounded-full">
                <Compass size={18} />
              </button>
            </DockIcon>
            <DockIcon className="text-[#1C1C1A] hover:bg-white/80">
              <button type="button" aria-label="Pass" onClick={() => scrollToId('pass')} className="flex h-full w-full items-center justify-center rounded-full">
                <Ticket size={18} />
              </button>
            </DockIcon>
            <DockIcon className="text-[#1C1C1A] hover:bg-white/80">
              <button type="button" aria-label="Events" onClick={() => scrollToId('events')} className="flex h-full w-full items-center justify-center rounded-full">
                <Calendar size={18} />
              </button>
            </DockIcon>
            <DockIcon className="text-[#1C1C1A] hover:bg-white/80">
              <button type="button" aria-label="FAQ" onClick={() => scrollToId('faq')} className="flex h-full w-full items-center justify-center rounded-full">
                <HelpCircle size={18} />
              </button>
            </DockIcon>
            <DockIcon className="bg-[#233D30] text-[#F7F5F0] hover:bg-[#1A2F24]">
              <button type="button" aria-label="Reserve" onClick={() => openReserve()} className="flex h-full w-full items-center justify-center rounded-full">
                <Sparkles size={17} />
              </button>
            </DockIcon>
          </Dock>
        </div>

        {/* Radix Reservation Dialog */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Reserve</DialogTitle>
              <DialogDescription>Hold now — pay at arrival.</DialogDescription>
            </DialogHeader>
            {confirmed ? (
              <div className="py-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#233D30] text-white">
                  <Check size={20} />
                </div>
                <p className="mt-4 font-display text-[20px] font-bold">Saved · {confirmed}</p>
                <Button className="mt-5 w-full" onClick={() => setDialogOpen(false)}>Done</Button>
              </div>
            ) : (
              <form onSubmit={submitBooking} className="mt-3 space-y-4" noValidate>
                <div className="rounded-xl bg-white/80 p-3 text-[13px] text-[#3F3D38]">
                  {activeItems.map((z) => z.short).join(' · ') || 'General'} · {guestCount} guests · {dayType}
                  {dialogNote && <div className="mt-1 text-[#5A5750]">{dialogNote}</div>}
                </div>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Name"
                  aria-label="Name"
                  className="w-full rounded-xl border border-[#1C1C1A]/15 bg-white px-4 py-2.5 text-[14.5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#233D30]"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  aria-label="Email"
                  className="w-full rounded-xl border border-[#1C1C1A]/15 bg-white px-4 py-2.5 text-[14.5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#233D30]"
                />
                {error && <p role="alert" className="text-[13px] text-[#9A3412]">{error}</p>}
                <Button type="submit" size="lg" className="w-full">Hold Spot</Button>
              </form>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </MotionConfig>
  )
}

export default App
