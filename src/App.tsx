import { useState } from 'react'
import { MotionConfig, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { EVENTS, FAQS, HOURS, ZONES } from './data/venue'
import { cn, formatUsd } from './lib/utils'
import { ParallaxBand } from './components/ParallaxBand'
import { Button } from './components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './components/ui/accordion'
import { Slider } from './components/ui/slider'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './components/ui/dialog'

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
  const progressScale = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 })

  const toggleZone = (id: string) => {
    setSelectedZones((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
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
    setConfirmed(`GL-${Math.floor(1000 + Math.random() * 9000)}`)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6F4F0] text-[#1C1C1A]">
        {/* Top scroll progress bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progressScale, transformOrigin: '0% 50%' }}
          className="fixed inset-x-0 top-0 z-50 h-[2px] bg-[#233D30]"
        />

        {/* Floating frosted navigation bar */}
        <header className="fixed inset-x-0 top-0 z-40 px-4 pt-3 sm:px-6 sm:pt-4">
          <div className="frosted-nav mx-auto flex h-[60px] max-w-[1240px] items-center justify-between rounded-full px-4 sm:px-6">
            <a href="#top" translate="no" className="font-display text-[19px] font-extrabold tracking-[-0.03em] text-[#1C1C1A]">
              GO.Land
            </a>
            <nav aria-label="Primary" className="hidden items-center gap-6 text-[14px] font-medium text-[#4E4B45] md:flex">
              <a href="#zones" className="hover:text-[#1C1C1A]">Zones</a>
              <a href="#pass" className="hover:text-[#1C1C1A]">Pass Builder</a>
              <a href="#events" className="hover:text-[#1C1C1A]">Events</a>
              <a href="#faq" className="hover:text-[#1C1C1A]">FAQ</a>
            </nav>
            <Button size="sm" onClick={() => openReserve()}>
              Reserve
            </Button>
          </div>
        </header>

        <main id="top">
          {/* 1. Full-bleed Parallax Hero with real frosted glass card */}
          <ParallaxBand
            image="./images/vr-arena.jpg"
            alt="GO.Land VR arena with players wearing wireless headsets and spectators cheering"
            strength={68}
            priority
            className="flex min-h-[90vh] items-end pb-12 pt-28 sm:items-center sm:pb-16"
          >
            <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                className="frosted-light max-w-[540px] rounded-[28px] p-7 sm:p-10"
              >
                <h1 className="font-display text-[clamp(2.35rem,4.6vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-[#1C1C1A]">
                  Play together inside one timber lodge.
                </h1>
                <p className="mt-4 text-[16px] leading-[1.6] text-[#3F3D38]">
                  Free-roam VR, a two-story Western Saloon laser tag arena, sunlit maple
                  bowling lanes, and an upstairs event mezzanine.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button size="lg" onClick={() => openReserve()}>
                    Reserve a Session
                    <ArrowRight size={16} aria-hidden="true" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() => document.getElementById('pass')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Build Group Pass
                  </Button>
                </div>
                <dl className="mt-7 grid grid-cols-3 gap-4 border-t border-[#1C1C1A]/10 pt-5">
                  <div>
                    <dt className="text-[12px] text-[#5A5750]">Zones</dt>
                    <dd className="font-display text-[19px] font-bold text-[#1C1C1A]">4 Worlds</dd>
                  </div>
                  <div>
                    <dt className="text-[12px] text-[#5A5750]">Laser Tag</dt>
                    <dd className="font-display text-[19px] font-bold text-[#1C1C1A]">2 Stories</dd>
                  </div>
                  <div>
                    <dt className="text-[12px] text-[#5A5750]">Open Daily</dt>
                    <dd className="font-display text-[19px] font-bold text-[#1C1C1A]">10:00+</dd>
                  </div>
                </dl>
              </motion.div>
            </div>
          </ParallaxBand>

          {/* 2. Zones Explorer using real Radix Tabs */}
          <section id="zones" className="scroll-mt-24 py-20 sm:py-28">
            <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div className="max-w-[560px]">
                  <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.75rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#1C1C1A]">
                    Explore every attraction.
                  </h2>
                  <p className="mt-2.5 text-[16px] text-[#5A5750]">
                    Switch between zones below to compare session times, capacity, and pricing.
                  </p>
                </div>
              </div>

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
                        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                        className="grid grid-cols-1 overflow-hidden rounded-[26px] border border-[#1C1C1A]/10 bg-white lg:grid-cols-12"
                      >
                        <div className="relative aspect-[16/10] bg-[#ECEAE4] lg:col-span-7 lg:aspect-auto">
                          <img
                            src={z.image}
                            alt={z.name}
                            className="h-full w-full object-cover"
                          />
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
                              <span className="block text-[12px] text-[#5A5750]">Per guest · {z.duration} min</span>
                              <span className="font-display text-[24px] font-extrabold text-[#1C1C1A]">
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

          {/* 3. Full-bleed Parallax Spotlight: Two-Story Saloon Laser Tag */}
          <ParallaxBand
            image="./images/saloon-laser-tag.jpg"
            alt="Two-story Western Saloon laser tag arena built in timber"
            strength={80}
            className="flex min-h-[70vh] items-center py-20"
          >
            <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
              <div className="frosted-light ml-auto max-w-[460px] rounded-[26px] p-7 sm:p-9">
                <h2 className="font-display text-[28px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#1C1C1A] sm:text-[32px]">
                  Two stories of timber cover and upper catwalks.
                </h2>
                <p className="mt-3 text-[15.5px] leading-[1.6] text-[#3F3D38]">
                  Hold the upstairs bridge over Main Street or flank through the stone courtyard
                  maze beside the bowling hall. Warm lanterns keep visibility sharp.
                </p>
                <div className="mt-6 flex flex-wrap gap-3 text-[13px] font-semibold text-[#1C1C1A]">
                  <span className="frosted-sm rounded-full px-3.5 py-1.5">6–24 players</span>
                  <span className="frosted-sm rounded-full px-3.5 py-1.5">25 min rounds</span>
                  <span className="frosted-sm rounded-full px-3.5 py-1.5">Ages 7+</span>
                </div>
              </div>
            </div>
          </ParallaxBand>

          {/* 4. Group Pass Builder using real Radix Tabs + Slider */}
          <section id="pass" className="scroll-mt-24 py-20 sm:py-28">
            <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
              <div className="max-w-[560px]">
                <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.75rem)] font-extrabold tracking-[-0.035em] text-[#1C1C1A]">
                  Build a group pass.
                </h2>
                <p className="mt-2.5 text-[16px] text-[#5A5750]">
                  Combine 3 or more zones for an automatic 15% bundle discount.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="rounded-[26px] border border-[#1C1C1A]/10 bg-white p-7 sm:p-8 lg:col-span-7">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1C1C1A]/10 pb-5">
                    <span className="font-display text-[15px] font-bold text-[#1C1C1A]">
                      Choose attractions ({activeItems.length}/4)
                    </span>
                    <Tabs value={dayType} onValueChange={(v) => setDayType(v as 'weekday' | 'weekend')}>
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
                            'flex items-center justify-between rounded-2xl border p-4 text-left transition-colors',
                            checked
                              ? 'border-[#233D30] bg-[#233D30]/6'
                              : 'border-[#1C1C1A]/12 bg-[#FAF9F7] hover:bg-[#F2F0EC]'
                          )}
                        >
                          <div>
                            <span className="block font-display text-[15px] font-bold text-[#1C1C1A]">{z.short}</span>
                            <span className="text-[13px] text-[#5A5750]">{formatUsd(z.price)} / guest · {z.duration} min</span>
                          </div>
                          <span
                            aria-hidden="true"
                            className={cn(
                              'flex h-6 w-6 items-center justify-center rounded-full border',
                              checked ? 'border-[#233D30] bg-[#233D30] text-white' : 'border-[#1C1C1A]/20 bg-white'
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
                      <label htmlFor="guest-slider" className="font-display text-[15px] font-bold text-[#1C1C1A]">
                        Group size
                      </label>
                      <span className="font-display text-[20px] font-extrabold text-[#233D30]">
                        {guestCount} {guestCount === 1 ? 'guest' : 'guests'}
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
                </div>

                <div className="flex flex-col justify-between rounded-[26px] bg-[#233D30] p-7 text-[#F6F4F0] sm:p-8 lg:col-span-5">
                  <div>
                    <h3 className="font-display text-[22px] font-bold tracking-[-0.025em]">Pass Summary</h3>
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
                            <span className="tabular-nums">{formatUsd(Math.round(z.price * guestCount * mult))}</span>
                          </li>
                        ))
                      )}
                    </ul>
                    {hasBundle && (
                      <div className="mt-5 flex items-center justify-between rounded-xl bg-[#C27B32] px-4 py-2.5 text-[13.5px] font-semibold text-white">
                        <span>Bundle discount (15% off)</span>
                        <span className="tabular-nums">-{formatUsd(discount)}</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-8 border-t border-dashed border-white/25 pt-5">
                    <div className="flex items-baseline justify-between">
                      <span className="text-[14px] text-[#D6E0DA]">Estimated total</span>
                      <span className="font-display text-[42px] font-extrabold leading-none tabular-nums">
                        {formatUsd(total)}
                      </span>
                    </div>
                    <Button
                      size="lg"
                      variant="glass"
                      disabled={activeItems.length === 0}
                      onClick={() => openReserve('Custom Group Pass')}
                      className="mt-6 w-full bg-white text-[#1C1C1A] hover:bg-[#F6F4F0]"
                    >
                      Reserve This Pass
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 5. Full-bleed Parallax Spotlight: Daylight Bowling & Bar */}
          <ParallaxBand
            image="./images/bowling-lanes.jpg"
            alt="Daylight maple bowling lanes with leather booths and hillside windows"
            strength={76}
            className="flex min-h-[68vh] items-center py-20"
          >
            <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
              <div className="frosted-light max-w-[460px] rounded-[26px] p-7 sm:p-9">
                <h2 className="font-display text-[28px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#1C1C1A] sm:text-[32px]">
                  Maple lanes lit by open hillside windows.
                </h2>
                <p className="mt-3 text-[15.5px] leading-[1.6] text-[#3F3D38]">
                  Order draft beers, crisp fries, and shareable plates straight to your
                  cognac booth between frames.
                </p>
                <div className="mt-6">
                  <Button onClick={() => openReserve('Bowling Lane Booking')}>
                    Book a Lane
                  </Button>
                </div>
              </div>
            </div>
          </ParallaxBand>

          {/* 6. Events Mezzanine using real Radix Tabs */}
          <section id="events" className="scroll-mt-24 py-20 sm:py-28">
            <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="overflow-hidden rounded-[26px] border border-[#1C1C1A]/10 lg:col-span-6">
                  <img
                    src="./images/events-mezzanine.jpg"
                    alt="Upstairs wood-paneled birthday mezzanine overlooking bowling lanes"
                    className="aspect-[16/11] w-full object-cover"
                  />
                </div>
                <div className="lg:col-span-6">
                  <h2 className="font-display text-[clamp(1.9rem,3.3vw,2.6rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#1C1C1A]">
                    Parties above the bowling hall.
                  </h2>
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
                        <div className="rounded-[24px] border border-[#1C1C1A]/10 bg-white p-6 sm:p-7">
                          <div className="flex flex-wrap items-baseline justify-between gap-3">
                            <h3 className="font-display text-[21px] font-bold text-[#1C1C1A]">{ev.title}</h3>
                            <span className="font-display text-[22px] font-extrabold text-[#233D30]">From {formatUsd(ev.price)}</span>
                          </div>
                          <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#5A5750]">{ev.summary}</p>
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
                        </div>
                      </TabsContent>
                    ))}
                  </Tabs>
                </div>
              </div>
            </div>
          </section>

          {/* 7. FAQ & Hours using real Radix Accordion */}
          <section id="faq" className="scroll-mt-24 border-t border-[#1C1C1A]/10 bg-white py-20 sm:py-24">
            <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <h2 className="font-display text-[clamp(1.85rem,3vw,2.4rem)] font-extrabold tracking-[-0.03em] text-[#1C1C1A]">
                    Plan your visit.
                  </h2>
                  <dl className="mt-6 space-y-2.5 rounded-[22px] bg-[#F6F4F0] p-5 text-[14px]">
                    {HOURS.map((h) => (
                      <div key={h.days} className="flex justify-between border-b border-[#1C1C1A]/8 pb-2 last:border-b-0 last:pb-0">
                        <dt className="text-[#5A5750]">{h.days}</dt>
                        <dd className="font-semibold tabular-nums text-[#1C1C1A]">{h.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className="lg:col-span-8">
                  <Accordion type="single" collapsible defaultValue="item-0">
                    {FAQS.map((f, i) => (
                      <AccordionItem key={f.q} value={`item-${i}`}>
                        <AccordionTrigger>{f.q}</AccordionTrigger>
                        <AccordionContent>{f.a}</AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="bg-[#1C2A23] px-5 py-14 text-[#F6F4F0] sm:px-8">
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
                <h3 className="mt-4 font-display text-[22px] font-bold text-[#1C1C1A]">Request saved</h3>
                <p className="mt-1 text-[14px] text-[#5A5750]">Reference code: <strong>{confirmed}</strong></p>
                <Button className="mt-6 w-full" onClick={() => setDialogOpen(false)}>Done</Button>
              </div>
            ) : (
              <form onSubmit={submitBooking} className="mt-3 space-y-4" noValidate>
                <div className="rounded-xl bg-white/75 p-3 text-[13px] text-[#3F3D38]">
                  <strong>Selection:</strong> {activeItems.map((z) => z.short).join(' · ') || 'General visit'} · {guestCount} guests · {dayType}
                  {dialogNote && <div className="mt-1 text-[#5A5750]">{dialogNote}</div>}
                </div>
                <div>
                  <label htmlFor="dlg-name" className="block text-[13px] font-semibold text-[#1C1C1A]">Name</label>
                  <input id="dlg-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Noam Levi" className="mt-1 w-full rounded-xl border border-[#1C1C1A]/15 bg-white px-4 py-2.5 text-[14.5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#233D30]" />
                </div>
                <div>
                  <label htmlFor="dlg-email" className="block text-[13px] font-semibold text-[#1C1C1A]">Email</label>
                  <input id="dlg-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="mt-1 w-full rounded-xl border border-[#1C1C1A]/15 bg-white px-4 py-2.5 text-[14.5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#233D30]" />
                </div>
                {error && <p role="alert" className="text-[13px] font-medium text-[#9A3412]">{error}</p>}
                <Button type="submit" size="lg" className="w-full">Hold Reservation</Button>
              </form>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </MotionConfig>
  )
}

export default App
