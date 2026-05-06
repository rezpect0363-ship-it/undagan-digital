'use client'

import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface HeroProps {
  guestName: string | null
  onOpen: () => void
}

export function Hero({ guestName, onOpen }: HeroProps) {
  return (
    <motion.section 
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background px-6"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-sage-light/20 blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 6, repeat: Infinity }}
        />
        <motion.div 
          className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-gold/10 blur-3xl"
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      {/* Floral corner decorations */}
      <div className="absolute top-0 left-0 h-32 w-32 border-t-2 border-l-2 border-sage-light/40 rounded-tl-3xl m-4" />
      <div className="absolute top-0 right-0 h-32 w-32 border-t-2 border-r-2 border-sage-light/40 rounded-tr-3xl m-4" />
      <div className="absolute bottom-0 left-0 h-32 w-32 border-b-2 border-l-2 border-sage-light/40 rounded-bl-3xl m-4" />
      <div className="absolute bottom-0 right-0 h-32 w-32 border-b-2 border-r-2 border-sage-light/40 rounded-br-3xl m-4" />

      <div className="relative z-10 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-sm uppercase tracking-[0.3em] text-primary/70 mb-4"
        >
          The Wedding of
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="font-serif text-5xl md:text-7xl font-medium text-foreground mb-2"
        >
          Naufal
        </motion.h1>
        
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="flex items-center justify-center gap-4 my-3"
        >
          <span className="h-px w-12 bg-gold" />
          <Heart className="h-5 w-5 text-gold fill-gold" />
          <span className="h-px w-12 bg-gold" />
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="font-serif text-5xl md:text-7xl font-medium text-foreground mb-8"
        >
          Sofia
        </motion.h1>

        {guestName && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="mb-8 p-4 border border-border/50 rounded-lg bg-card/50 backdrop-blur-sm"
          >
            <p className="text-sm text-muted-foreground mb-1">Kepada Yth.</p>
            <p className="text-sm text-muted-foreground">Bapak/Ibu/Saudara/i:</p>
            <p className="font-serif text-xl md:text-2xl text-foreground mt-2">{guestName}</p>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.6 }}
        >
          <Button
            onClick={onOpen}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-base font-medium tracking-wide rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <Heart className="mr-2 h-4 w-4" />
            Buka Undangan
          </Button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="mt-8 text-xs text-muted-foreground"
        >
          29 Mei 2026
        </motion.p>
      </div>
    </motion.section>
  )
}
