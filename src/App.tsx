import { useEffect, useState } from 'react'
import { MotionConfig, motion, useReducedMotion } from 'framer-motion'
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

// Pre-built shadcn / Radix UI foundation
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

// Real upstream registry animation components (Magic UI & Aceternity UI)
import { BlurFade } from './components/motion/blur-fade'
import { TextAnimate } from './components/motion/text-animate'
import { ShimmerButton } from './components/motion/shimmer-button'
import { ScrollProgress } from './components/motion/scroll-progress'
import { Dock, DockIcon } from './components/motion/dock'
import { Lens } from './components/motion/lens'
import { MagicCard } from './components/motion/magic-card'
import { ProgressiveBlur } from './components/motion/progressive-blur'
import { CardBody, CardContainer, CardItem } from './components/motion/3d-card'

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

  // Real Lenis inertia smooth scroll
  useEffect(() => {
    if (prefersReduced) return
    const lenis = new Lenis({
      duration: 1.08,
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
          toast(`Removed ${zone.short} from pass`)
        } else {
          toast.success(`Added ${zone.short} to pass`, {
            description: next.length >= 3 ? '15% bundle discount active' : undefined,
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
    if (!email.includes('@')) return setError('Please enter a valid email address.')
    setError('')
    const ref = `GL-${Math.floor(1000 + Math.random() * 9000)}`
    setConfirmed(ref)
    toast.success(`Reservation hold saved (${ref})`)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6F4F0] text-[#1C1C1A]">
        <Toaster position="top-center" richColors />

        {/* Magic UI ScrollProgress (overridden with venue forest-to-amber palette, zero purple) */}
        <ScrollProgress className="h-[3px] bg-gradient-to-r from-[#233D30] via-[#4A8066] to-[#C27B32]" />

        {/* Floating frosted navigation bar */}
        <header className="fixed inset-x-0 top-0 z-40 px-4 pt-3 sm:px-6 sm:pt-4">
          <div className="frosted-nav mx-auto flex h-[60px] max-w-[1240px] items-center justify-between rounded-full px-4 sm:px-6">
            <a
              href="#top"
              translate="no"
              className="font-display text-[19px] font-extrabold tracking-[-0.03em] text-[#1C1C1A]"
            >
              GO.Land
            </a>
            <nav
              aria-label="Primary"
              className="hidden items-center gap-6 text-[14px] font-medium text-[#4E4B45] md:flex"
            >
              <a href="#zones" className="transition-colors hover:text-[#1C1C1A]">
                Zones
              </a>
              <a href="#pass" className="transition-colors hover:text-[#1C1C1A]">
                Pass Builder
              </a>
              <a href="#events" className="transition-colors hover:text-[#1C1C1A]">
                Events
              </a>
              <a href="#faq" className="transition-colors hover:text-[#1C1C1A]">
                FAQ
              </a>
            </nav>
            <Button size="sm" onClick={() => openReserve()}>
              Reserve
            </Button>
          </div>
        </header>

        <main id="top">
          {/* 1. Full-bleed Parallax Hero + Aceternity 3D Tilt Glass Card + Magic UI TextAnimate & ShimmerButton */}
          <ParallaxBand
            image="./images/vr-arena.jpg"
            alt="GO.Land VR arena with players wearing wireless headsets and spectators cheering"
            strength={72}
            priority
            className="flex min-h-[94vh] items-end pb-14 pt-28 sm:items-center sm:pb-16"
          >
            <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
              <CardContainer containerClassName="py-0 justify-start" className="w-full max-w-[560px]">
                <CardBody className="frosted-light h-auto w-full rounded-[30px] p-7 sm:p-10">
                  <CardItem translateZ={36} className="w-full">
                    <TextAnimate
                      as="h1"
                      by="word"
                      animation="blurInUp"
                      duration={0.65}
                      once
                      className="font-display text-[clamp(2.35rem,4.6vw,3.65rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-[#1C1C1A]"
                    >
                      Play together inside one timber lodge.
                    </TextAnimate>
                  </CardItem>

                  <CardItem translateZ={22} className="w-full">
                    <p className="mt-4 text-[16px] leading-[1.6] text-[#3F3D38]">
                      Free-roam VR, a two-story Western Saloon laser tag arena, sunlit maple
                      bowling lanes, and an upstairs event mezzanine.
                    </p>
                  </CardItem>

                  <CardItem translateZ={30} className="mt-7 flex w-full flex-wrap items-center gap-3">
                    <ShimmerButton
                      onClick={() => openReserve()}
                      background="#233D30"
                      shimmerColor="#F4C98A"
                      shimmerDuration="2.8s"
                      className="h-12 px-7 text-[15px] font-semibold text-[#F6F4F0] shadow-[0_14px_30px_-10px_rgba(35,61,48,0.55)]"
                    >
                      <span className="inline-flex items-center gap-2">
                        Reserve a Session
                        <ArrowRight size={16} aria-hidden="true" />
                      </span>
                    </ShimmerButton>
                    <Button
                      size="lg"
                      variant="outline"
                      onClick={() => scrollToId('pass')}
                    >
                      Build Group Pass
                    </Button>
                  </CardItem>

                  <CardItem
                    translateZ={16}
                    className="mt-7 grid w-full grid-cols-3 gap-4 border-t border-[#1C1C1A]/10 pt-5"
                  >
                    <div>
                      <span className="block text-[12px] text-[#5A5750]">Zones</span>
                      <span className="font-display text-[19px] font-bold text-[#1C1C1A]">
                        4 Worlds
                      </span>
                    </div>
                    <div>
                      <span className="block text-[12px] text-[#5A5750]">Laser Tag</span>
                      <span className="font-display text-[19px] font-bold text-[#1C1C1A]">
                        2 Stories
                      </span>
                    </div>
                    <div>
                      <span className="block text-[12px] text-[#5A5750]">Open Daily</span>
                      <span className="font-display text-[19px] font-bold text-[#1C1C1A]">
                        10:00+
                      </span>
                    </div>
                  </CardItem>
                </CardBody>
              </CardContainer>
            </div>

            {/* Magic UI optical progressive blur along bottom transition */}
            <ProgressiveBlur height="18%" position="bottom" blurLevels={[1, 2, 4, 8, 16]} />
          </ParallaxBand>

          {/* 2. Zones Explorer — Real Radix Tabs + Magic UI Optical Lens + BlurFade */}
          <section id="zones" className="scroll-mt-24 py-20 sm:py-28">
            <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
              <BlurFade inView delay={0.05}>
                <div className="max-w-[560px]">
                  <TextAnimate
                    as="h2"
                    by="word"
                    animation="blurInUp"
                    once
                    className="font-display text-[clamp(1.9rem,3.4vw,2.75rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#1C1C1A]"
                  >
                    Explore every attraction.
                  </TextAnimate>
                  <p className="mt-2.5 text-[16px] text-[#5A5750]">
                    Switch tabs to inspect specs. Hover any venue photo to inspect details through
                    the optical magnifying lens.
                  </p>
                </div>
              </BlurFade>

              <Tabs defaultValue="vr" className="mt-10">
                <TabsList className="flex-wrap">
                  {ZONES.map((z) => (
                    <TabsTrigger key={z.id} value={z.id}>
                      {z.short}
                    </TabsTrigger>
                  ))}
                </TabsList>

                {ZONES.map((z) => {
                  const added = selectedZones.includes(z.id)
                  return (
                    <TabsContent key={z.id} value={z.id} className="mt-6">
                      <motion.div
                        initial={prefersReduced ? false : { opacity: 0, y: 14, filter: 'blur(6px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        transition={{ duration: 0.36, ease: [0.23, 1, 0.32, 1] }}
                        className="grid grid-cols-1 overflow-hidden rounded-[26px] border border-[#1C1C1A]/10 bg-white shadow-[0_18px_46px_-22px_rgba(20,24,22,0.16)] lg:grid-cols-12"
                      >
                        <div className="relative aspect-[16/10] bg-[#ECEAE4] lg:col-span-7 lg:aspect-auto">
                          <Lens zoomFactor={1.45} lensSize={190} ariaLabel={`Zoom into ${z.name}`}>
                            <img
                              src={z.image}
                              alt={z.name}
                              className="h-full w-full object-cover"
                            />
                          </Lens>
                        </div>

                        <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-5">
                          <div>
                            <h3 className="font-display text-[26px] font-bold tracking-[-0.03em] text-[#1C1C1A]">
                              {z.name}
                            </h3>
                            <p className="mt-3 text-[15.5px] leading-[1.6] text-[#5A5750]">
                              {z.description}
                            </p>
                            <ul className="mt-6 space-y-2.5 border-t border-[#1C1C1A]/10 pt-5">
                              {z.features.map((f) => (
                                <li key={f} className="flex items-center gap-2.5 text-[14.5px] text-[#1C1C1A]">
                                  <Check size={15} className="shrink-0 text-[#233D30]" aria-hidden="true" />
                                  {f}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#1C1C1A]/10 pt-5">
                            <div>
                              <span className="block text-[12px] text-[#5A5750]">
                                Per guest · {z.duration} min
                              </span>
                              <span className="font-display text-[24px] font-extrabold text-[#1C1C1A] tabular-nums">
                                {formatUsd(z.price)}
                              </span>
                            </div>
                            <Button
                              variant={added ? 'outline' : 'default'}
                              onClick={() => toggleZone(z.id)}
                            >
                              {added ? 'In Pass' : 'Add to Pass'}
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    </TabsContent>
                  )
                })}
              </Tabs>
            </div>
          </section>

          {/* 3. Full-bleed Parallax Spotlight: Two-Story Saloon Laser Tag + 3D Tilt Glass Card */}
          <ParallaxBand
            image="./images/saloon-laser-tag.jpg"
            alt="Two-story Western Saloon laser tag arena built in timber"
            strength={82}
            className="flex min-h-[72vh] items-center py-20"
          >
            <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
              <BlurFade inView className="flex justify-end">
                <CardContainer containerClassName="py-0" className="w-full max-w-[470px]">
                  <CardBody className="frosted-light h-auto w-full rounded-[28px] p-7 sm:p-9">
                    <CardItem translateZ={30}>
                      <h2 className="font-display text-[28px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#1C1C1A] sm:text-[32px]">
                        Two stories of timber cover and upper catwalks.
                      </h2>
                    </CardItem>
                    <CardItem translateZ={18}>
                      <p className="mt-3 text-[15.5px] leading-[1.6] text-[#3F3D38]">
                        Hold the upstairs bridge over Main Street or flank through the stone courtyard
                        maze beside the bowling hall. Warm lanterns keep visibility sharp.
                      </p>
                    </CardItem>
                    <CardItem translateZ={24} className="mt-6 flex flex-wrap gap-2.5 text-[13px] font-semibold text-[#1C1C1A]">
                      <span className="frosted-sm rounded-full px-3.5 py-1.5">6–24 players</span>
                      <span className="frosted-sm rounded-full px-3.5 py-1.5">25 min rounds</span>
                      <span className="frosted-sm rounded-full px-3.5 py-1.5">Ages 7+</span>
                    </CardItem>
                  </CardBody>
                </CardContainer>
              </BlurFade>
            </div>
          </ParallaxBand>

          {/* 4. Group Pass Builder — Radix Slider & Tabs + Magic UI MagicCard + NumberFlow Rolling Digits */}
          <section id="pass" className="scroll-mt-24 py-20 sm:py-28">
            <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
              <BlurFade inView>
                <div className="max-w-[560px]">
                  <TextAnimate
                    as="h2"
                    by="word"
                    animation="blurInUp"
                    once
                    className="font-display text-[clamp(1.9rem,3.4vw,2.75rem)] font-extrabold tracking-[-0.035em] text-[#1C1C1A]"
                  >
                    Build a group pass.
                  </TextAnimate>
                  <p className="mt-2.5 text-[16px] text-[#5A5750]">
                    Combine 3 or more zones for an automatic 15% bundle discount.
                  </p>
                </div>
              </BlurFade>

              <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
                <BlurFade inView delay={0.08} className="lg:col-span-7">
                  <MagicCard
                    gradientSize={260}
                    gradientFrom="#233D30"
                    gradientTo="#C27B32"
                    gradientColor="#DCE6DF"
                    gradientOpacity={0.35}
                    className="rounded-[26px] border border-[#1C1C1A]/10 bg-white p-7 sm:p-8"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1C1C1A]/10 pb-5">
                      <span className="font-display text-[15px] font-bold text-[#1C1C1A]">
                        Choose attractions ({activeItems.length}/4)
                      </span>
                      <Tabs
                        value={dayType}
                        onValueChange={(v) => setDayType(v as 'weekday' | 'weekend')}
                      >
                        <TabsList>
                          <TabsTrigger value="weekday">Weekday</TabsTrigger>
                          <TabsTrigger value="weekend">Weekend</TabsTrigger>
                        </TabsList>
                      </Tabs>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {ZONES.map((z) => {
                        const checked = selectedZones.includes(z.id)
                        return (
                          <button
                            key={z.id}
                            type="button"
                            aria-pressed={checked}
                            onClick={() => toggleZone(z.id)}
                            className={cn(
                              'flex items-center justify-between rounded-2xl border p-4 text-left transition-transform duration-150 active:scale-[0.98]',
                              checked
                                ? 'border-[#233D30] bg-[#233D30]/6'
                                : 'border-[#1C1C1A]/12 bg-[#FAF9F7] hover:bg-[#F2F0EC]'
                            )}
                          >
                            <div>
                              <span className="block font-display text-[15px] font-bold text-[#1C1C1A]">
                                {z.short}
                              </span>
                              <span className="text-[13px] text-[#5A5750]">
                                {formatUsd(z.price)} / guest · {z.duration} min
                              </span>
                            </div>
                            <span
                              aria-hidden="true"
                              className={cn(
                                'flex h-6 w-6 items-center justify-center rounded-full border transition-colors',
                                checked
                                  ? 'border-[#233D30] bg-[#233D30] text-white'
                                  : 'border-[#1C1C1A]/20 bg-white'
                              )}
                            >
                              {checked && <Check size={14} />}
                            </span>
                          </button>
                        )
                      })}
                    </div>

                    <div className="mt-8 border-t border-[#1C1C1A]/10 pt-6">
                      <div className="mb-3 flex items-center justify-between">
                        <label
                          htmlFor="guest-slider"
                          className="font-display text-[15px] font-bold text-[#1C1C1A]"
                        >
                          Group size
                        </label>
                        <span className="font-display inline-flex items-baseline gap-1 text-[22px] font-extrabold text-[#233D30]">
                          <NumberFlow value={guestCount} />
                          <span className="text-[14px] font-semibold text-[#5A5750]">
                            {guestCount === 1 ? 'guest' : 'guests'}
                          </span>
                        </span>
                      </div>
                      <Slider
                        id="guest-slider"
                        value={guests}
                        onValueChange={setGuests}
                        min={1}
                        max={30}
                        step={1}
                        aria-label="Number of guests"
                      />
                    </div>
                  </MagicCard>
                </BlurFade>

                <BlurFade inView delay={0.14} className="lg:col-span-5">
                  <div className="flex h-full flex-col justify-between rounded-[26px] bg-[#233D30] p-7 text-[#F6F4F0] shadow-[0_24px_54px_-18px_rgba(35,61,48,0.45)] sm:p-8">
                    <div>
                      <h3 className="font-display text-[22px] font-bold tracking-[-0.025em]">
                        Pass Summary
                      </h3>
                      <p className="mt-1 text-[13.5px] capitalize text-[#D6E0DA]">
                        {dayType} · {guestCount} {guestCount === 1 ? 'guest' : 'guests'}
                      </p>
                      <ul className="mt-5 space-y-2.5 border-t border-white/15 pt-5 text-[14.5px]">
                        {activeItems.length === 0 ? (
                          <li className="text-[#D6E0DA]">Select at least one zone to see pricing.</li>
                        ) : (
                          activeItems.map((z) => (
                            <li key={z.id} className="flex justify-between">
                              <span>{z.name}</span>
                              <span className="tabular-nums">
                                <NumberFlow
                                  value={Math.round(z.price * guestCount * mult)}
                                  format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
                                />
                              </span>
                            </li>
                          ))
                        )}
                      </ul>
                      {hasBundle && (
                        <div className="mt-5 flex items-center justify-between rounded-xl bg-[#C27B32] px-4 py-2.5 text-[13.5px] font-semibold text-white">
                          <span>Bundle discount (15% off)</span>
                          <span className="tabular-nums">
                            -
                            <NumberFlow
                              value={discount}
                              format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
                            />
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="mt-8 border-t border-dashed border-white/25 pt-5">
                      <div className="flex items-baseline justify-between">
                        <span className="text-[14px] text-[#D6E0DA]">Estimated total</span>
                        <NumberFlow
                          value={total}
                          format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
                          className="font-display text-[44px] font-extrabold leading-none tabular-nums"
                        />
                      </div>
                      <ShimmerButton
                        disabled={activeItems.length === 0}
                        onClick={() => openReserve('Custom Group Pass')}
                        background="#FFFFFF"
                        shimmerColor="#C27B32"
                        className="mt-6 h-12 w-full text-[15px] font-bold text-[#1C1C1A] disabled:opacity-45"
                      >
                        Reserve This Pass
                      </ShimmerButton>
                    </div>
                  </div>
                </BlurFade>
              </div>
            </div>
          </section>

          {/* 5. Full-bleed Parallax Spotlight: Daylight Bowling & Bar */}
          <ParallaxBand
            image="./images/bowling-lanes.jpg"
            alt="Daylight maple bowling lanes with leather booths and hillside windows"
            strength={78}
            className="flex min-h-[70vh] items-center py-20"
          >
            <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
              <BlurFade inView>
                <CardContainer containerClassName="py-0 justify-start" className="w-full max-w-[460px]">
                  <CardBody className="frosted-light h-auto w-full rounded-[28px] p-7 sm:p-9">
                    <CardItem translateZ={28}>
                      <h2 className="font-display text-[28px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#1C1C1A] sm:text-[32px]">
                        Maple lanes lit by open hillside windows.
                      </h2>
                    </CardItem>
                    <CardItem translateZ={18}>
                      <p className="mt-3 text-[15.5px] leading-[1.6] text-[#3F3D38]">
                        Order draft beers, crisp fries, and shareable plates straight to your
                        cognac booth between frames.
                      </p>
                    </CardItem>
                    <CardItem translateZ={24} className="mt-6">
                      <Button onClick={() => openReserve('Bowling Lane Booking')}>
                        Book a Lane
                      </Button>
                    </CardItem>
                  </CardBody>
                </CardContainer>
              </BlurFade>
            </div>
          </ParallaxBand>

          {/* 6. Events Mezzanine — Optical Lens + Radix Tabs + BlurFade */}
          <section id="events" className="scroll-mt-24 py-20 sm:py-28">
            <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <BlurFade inView className="overflow-hidden rounded-[26px] border border-[#1C1C1A]/10 lg:col-span-6">
                  <Lens zoomFactor={1.4} lensSize={180} ariaLabel="Zoom into events mezzanine">
                    <img
                      src="./images/events-mezzanine.jpg"
                      alt="Upstairs wood-paneled birthday mezzanine overlooking bowling lanes"
                      className="aspect-[16/11] w-full object-cover"
                    />
                  </Lens>
                </BlurFade>

                <BlurFade inView delay={0.1} className="lg:col-span-6">
                  <TextAnimate
                    as="h2"
                    by="word"
                    animation="blurInUp"
                    once
                    className="font-display text-[clamp(1.9rem,3.3vw,2.6rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#1C1C1A]"
                  >
                    Parties above the bowling hall.
                  </TextAnimate>
                  <Tabs defaultValue="birthday" className="mt-6">
                    <TabsList className="flex-wrap">
                      {EVENTS.map((ev) => (
                        <TabsTrigger key={ev.id} value={ev.id}>
                          {ev.label}
                        </TabsTrigger>
                      ))}
                    </TabsList>
                    {EVENTS.map((ev) => (
                      <TabsContent key={ev.id} value={ev.id} className="mt-5">
                        <motion.div
                          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
                          className="rounded-[24px] border border-[#1C1C1A]/10 bg-white p-6 sm:p-7"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-3">
                            <h3 className="font-display text-[21px] font-bold text-[#1C1C1A]">
                              {ev.title}
                            </h3>
                            <span className="font-display text-[22px] font-extrabold text-[#233D30]">
                              From {formatUsd(ev.price)}
                            </span>
                          </div>
                          <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#5A5750]">
                            {ev.summary}
                          </p>
                          <ul className="mt-4 space-y-2">
                            {ev.items.map((item) => (
                              <li key={item} className="flex items-center gap-2 text-[14px] text-[#1C1C1A]">
                                <Check size={14} className="shrink-0 text-[#233D30]" aria-hidden="true" />
                                {item}
                              </li>
                            ))}
                          </ul>
                          <Button className="mt-6" onClick={() => openReserve(`Event Inquiry: ${ev.title}`)}>
                            Request {ev.label}
                          </Button>
                        </motion.div>
                      </TabsContent>
                    ))}
                  </Tabs>
                </BlurFade>
              </div>
            </div>
          </section>

          {/* 7. FAQ & Hours — Radix Accordion */}
          <section id="faq" className="scroll-mt-24 border-t border-[#1C1C1A]/10 bg-white py-20 sm:py-24">
            <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                <BlurFade inView className="lg:col-span-4">
                  <h2 className="font-display text-[clamp(1.85rem,3vw,2.4rem)] font-extrabold tracking-[-0.03em] text-[#1C1C1A]">
                    Plan your visit.
                  </h2>
                  <dl className="mt-6 space-y-2.5 rounded-[22px] bg-[#F6F4F0] p-5 text-[14px]">
                    {HOURS.map((h) => (
                      <div
                        key={h.days}
                        className="flex justify-between border-b border-[#1C1C1A]/8 pb-2 last:border-b-0 last:pb-0"
                      >
                        <dt className="text-[#5A5750]">{h.days}</dt>
                        <dd className="font-semibold tabular-nums text-[#1C1C1A]">{h.time}</dd>
                      </div>
                    ))}
                  </dl>
                </BlurFade>
                <BlurFade inView delay={0.08} className="lg:col-span-8">
                  <Accordion type="single" collapsible defaultValue="item-0">
                    {FAQS.map((f, i) => (
                      <AccordionItem key={f.q} value={`item-${i}`}>
                        <AccordionTrigger>{f.q}</AccordionTrigger>
                        <AccordionContent>{f.a}</AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </BlurFade>
              </div>
            </div>
          </section>
        </main>

        {/* Footer with generous bottom clearance for the floating Magic UI Dock */}
        <footer className="bg-[#1C2A23] px-5 pb-28 pt-14 text-[#F6F4F0] sm:px-8">
          <div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <span translate="no" className="font-display text-[24px] font-extrabold tracking-[-0.03em]">
                GO.Land
              </span>
              <p className="mt-1 text-[14px] text-[#C6D1CA]">
                VR Arena · Western Saloon Laser Tag · Daylight Bowling · Events Mezzanine
              </p>
            </div>
            <p className="text-[13px] text-[#9FB0A5]">© {new Date().getFullYear()} GO.Land</p>
          </div>
        </footer>

        {/* Magic UI Floating Magnification Dock (real macOS-style spring dock in frosted glass!) */}
        <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4">
          <Dock
            iconSize={40}
            iconMagnification={56}
            iconDistance={110}
            className="frosted-nav pointer-events-auto mt-0 h-[58px] gap-1.5 rounded-full px-2.5"
          >
            <DockIcon className="text-[#1C1C1A] hover:bg-white/80">
              <button
                type="button"
                aria-label="Jump to top"
                onClick={() => scrollToId('top')}
                className="flex h-full w-full items-center justify-center rounded-full"
              >
                <Home size={19} />
              </button>
            </DockIcon>
            <DockIcon className="text-[#1C1C1A] hover:bg-white/80">
              <button
                type="button"
                aria-label="Jump to Zones"
                onClick={() => scrollToId('zones')}
                className="flex h-full w-full items-center justify-center rounded-full"
              >
                <Compass size={19} />
              </button>
            </DockIcon>
            <DockIcon className="text-[#1C1C1A] hover:bg-white/80">
              <button
                type="button"
                aria-label="Jump to Pass Builder"
                onClick={() => scrollToId('pass')}
                className="flex h-full w-full items-center justify-center rounded-full"
              >
                <Ticket size={19} />
              </button>
            </DockIcon>
            <DockIcon className="text-[#1C1C1A] hover:bg-white/80">
              <button
                type="button"
                aria-label="Jump to Events"
                onClick={() => scrollToId('events')}
                className="flex h-full w-full items-center justify-center rounded-full"
              >
                <Calendar size={19} />
              </button>
            </DockIcon>
            <DockIcon className="text-[#1C1C1A] hover:bg-white/80">
              <button
                type="button"
                aria-label="Jump to FAQ"
                onClick={() => scrollToId('faq')}
                className="flex h-full w-full items-center justify-center rounded-full"
              >
                <HelpCircle size={19} />
              </button>
            </DockIcon>
            <DockIcon className="bg-[#233D30] text-[#F6F4F0] hover:bg-[#1A2F24]">
              <button
                type="button"
                aria-label="Reserve a session"
                onClick={() => openReserve()}
                className="flex h-full w-full items-center justify-center rounded-full"
              >
                <Sparkles size={18} />
              </button>
            </DockIcon>
          </Dock>
        </div>

        {/* Real Radix Dialog for Reservations */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Reserve at GO.Land</DialogTitle>
              <DialogDescription>
                Hold your session now — pay at the front desk when you arrive.
              </DialogDescription>
            </DialogHeader>

            {confirmed ? (
              <div className="py-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#233D30] text-white">
                  <Check size={22} aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-[22px] font-bold text-[#1C1C1A]">
                  Request saved
                </h3>
                <p className="mt-1 text-[14px] text-[#5A5750]">
                  Reference code: <strong>{confirmed}</strong>
                </p>
                <Button className="mt-6 w-full" onClick={() => setDialogOpen(false)}>
                  Done
                </Button>
              </div>
            ) : (
              <form onSubmit={submitBooking} className="mt-3 space-y-4" noValidate>
                <div className="rounded-xl bg-white/75 p-3 text-[13px] text-[#3F3D38]">
                  <strong>Selection:</strong>{' '}
                  {activeItems.map((z) => z.short).join(' · ') || 'General visit'} · {guestCount}{' '}
                  guests · {dayType}
                  {dialogNote && <div className="mt-1 text-[#5A5750]">{dialogNote}</div>}
                </div>
                <div>
                  <label htmlFor="dlg-name" className="block text-[13px] font-semibold text-[#1C1C1A]">
                    Name
                  </label>
                  <input
                    id="dlg-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Noam Levi"
                    className="mt-1 w-full rounded-xl border border-[#1C1C1A]/15 bg-white px-4 py-2.5 text-[14.5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#233D30]"
                  />
                </div>
                <div>
                  <label htmlFor="dlg-email" className="block text-[13px] font-semibold text-[#1C1C1A]">
                    Email
                  </label>
                  <input
                    id="dlg-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1 w-full rounded-xl border border-[#1C1C1A]/15 bg-white px-4 py-2.5 text-[14.5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#233D30]"
                  />
                </div>
                {error && (
                  <p role="alert" className="text-[13px] font-medium text-[#9A3412]">
                    {error}
                  </p>
                )}
                <Button type="submit" size="lg" className="w-full">
                  Hold Reservation
                </Button>
              </form>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </MotionConfig>
  )
}

export default App
