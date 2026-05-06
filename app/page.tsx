'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { Hero } from '@/components/wedding/hero'
import { Couple } from '@/components/wedding/couple'
import { Countdown } from '@/components/wedding/countdown'
import { Events } from '@/components/wedding/events'
import { Gallery } from '@/components/wedding/gallery' // Import Komponen Gallery
import { DigitalGift } from '@/components/wedding/digital-gift'
import { RSVP } from '@/components/wedding/rsvp'
import { GuestBook } from '@/components/wedding/guest-book'
import { MusicToggle } from '@/components/wedding/music-toggle'
import { Footer } from '@/components/wedding/footer'

function WeddingInvitationContent() {
  const searchParams = useSearchParams()
  const [isOpen, setIsOpen] = useState(false)
  const [guestName, setGuestName] = useState<string | null>(null)

  useEffect(() => {
    const name = searchParams.get('to')
    if (name) {
      setGuestName(decodeURIComponent(name))
    }
  }, [searchParams])

  const handleOpen = () => {
    setIsOpen(true)
    // Scroll to top when opening
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <>
      <AnimatePresence mode="wait">
        {!isOpen && (
          <Hero guestName={guestName} onOpen={handleOpen} />
        )}
      </AnimatePresence>

      {isOpen && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="min-h-screen"
        >
          {/* Opening Section */}
          <section className="py-20 px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <p className="text-sm uppercase tracking-[0.3em] text-primary/70 mb-4">
                The Wedding of
              </p>
              <h1 className="font-serif text-4xl md:text-6xl text-foreground mb-4">
                Naufal & Sofia
              </h1>
              <p className="text-muted-foreground">
                29 - 30 Mei 2026
              </p>
            </motion.div>
          </section>

          <Couple />
          <Countdown />
          <Events />
          
          {/* Our Gallery ditambahkan setelah Events */}
          <Gallery />

          <RSVP />
          <GuestBook />
          <DigitalGift />
          <Footer />
          
          <MusicToggle autoPlay />
        </motion.main>
      )}
    </>
  )
}

export default function WeddingInvitation() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-pulse">
            <p className="font-serif text-2xl text-foreground">Loading...</p>
          </div>
        </div>
      </div>
    }>
      <WeddingInvitationContent />
    </Suspense>
  )
}