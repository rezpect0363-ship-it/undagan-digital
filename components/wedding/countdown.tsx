'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

const WEDDING_DATE = new Date('2026-05-29T09:00:00+07:00').getTime()

function calculateTimeLeft(): TimeLeft {
  const now = new Date().getTime()
  const difference = WEDDING_DATE - now

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((difference % (1000 * 60)) / 1000),
  }
}

const fadeUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' }
  }
}

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setTimeLeft(calculateTimeLeft())
    
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const timeUnits = [
    { value: timeLeft.days, label: 'Hari' },
    { value: timeLeft.hours, label: 'Jam' },
    { value: timeLeft.minutes, label: 'Menit' },
    { value: timeLeft.seconds, label: 'Detik' },
  ]

  return (
    <section className="py-20 px-6 bg-primary/5">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={fadeUpVariants}
        className="max-w-4xl mx-auto text-center"
      >
        <p className="text-sm uppercase tracking-[0.3em] text-primary/70 mb-4">
          Menghitung Hari
        </p>
        <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-12">
          Menuju Hari Bahagia
        </h2>

        <div className="grid grid-cols-4 gap-3 md:gap-6 max-w-lg mx-auto">
          {timeUnits.map((unit, index) => (
            <motion.div
              key={unit.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-card border border-border rounded-xl p-4 md:p-6 shadow-sm"
            >
              <span className="font-serif text-3xl md:text-5xl text-foreground block">
                {mounted ? String(unit.value).padStart(2, '0') : '--'}
              </span>
              <span className="text-xs md:text-sm text-muted-foreground mt-2 block">
                {unit.label}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-8 text-muted-foreground text-sm"
        >
          Jumat, 29 Mei 2026
        </motion.p>
      </motion.div>
    </section>
  )
}
