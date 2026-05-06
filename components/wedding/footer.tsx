'use client'

import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

const fadeUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' }
  }
}

export function Footer() {
  return (
    <footer className="py-16 px-6 bg-primary/10">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={fadeUpVariants}
        className="max-w-2xl mx-auto text-center"
      >
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="h-px w-12 bg-gold/50" />
          <Heart className="h-6 w-6 text-gold fill-gold/50" />
          <span className="h-px w-12 bg-gold/50" />
        </div>

        <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-4">
          Terima Kasih
        </h2>
        
        <p className="text-muted-foreground leading-relaxed mb-8">
          Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila 
          Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kami.
        </p>

        <div className="mb-8">
          <p className="text-sm text-muted-foreground mb-2">
            Wassalamualaikum Wr. Wb.
          </p>
          <p className="font-serif text-xl text-foreground">
            Naufal & Sofia
          </p>
        </div>

        <div className="pt-8 border-t border-border/50">
          <p className="text-xs text-muted-foreground">
            Made with <Heart className="inline-block h-3 w-3 text-gold fill-gold mx-1" /> 
            for Naufal & Sofia
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            &copy; 2026 Wedding Invitation
          </p>
        </div>
      </motion.div>
    </footer>
  )
}
