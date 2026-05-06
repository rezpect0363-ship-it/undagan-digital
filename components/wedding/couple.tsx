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

export function Couple() {
  return (
    <section className="py-20 px-6 bg-secondary/30">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeUpVariants}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-primary/70 mb-4">
            Bismillahirrahmanirrahim
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">
            Assalamualaikum Wr. Wb.
          </h2>
          <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud mengundang 
            Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-8">
          {/* Groom */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeUpVariants}
            className="text-center"
          >
            <div className="relative inline-block mb-6">
              <div className="w-48 h-48 md:w-56 md:h-56 rounded-full bg-muted border-4 border-gold/30 overflow-hidden mx-auto">
                <img 
                  src="/couple-naufal.jpeg" 
                  alt="Ahmad Naufal Lubabsyah"
                  className="w-full h-full object-cover object-[center_28%]"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-gold rounded-full flex items-center justify-center">
                <span className="text-gold-dark font-serif text-lg">♂</span>
              </div>
            </div>
            <h3 className="font-serif text-lg md:text-2xl text-foreground mb-2 whitespace-nowrap">
              Ahmad Naufal Lubabsyah, S.kom.
            </h3>
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
              Putra dari<br />
              Bapak Setari & Ibu Repi
            </p>
          </motion.div>

          {/* Divider on mobile */}
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center md:hidden"
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold/50" />
              <Heart className="h-6 w-6 text-gold fill-gold/50" />
              <span className="h-px w-8 bg-gold/50" />
            </div>
          </motion.div>

          {/* Bride */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeUpVariants}
            className="text-center"
          >
            <div className="relative inline-block mb-6">
              <div className="w-48 h-48 md:w-56 md:h-56 rounded-full bg-muted border-4 border-gold/30 overflow-hidden mx-auto">
                <img 
                  src="/couple-sofia.jpeg" 
                  alt="Sofia Putri Amalia"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-gold rounded-full flex items-center justify-center">
                <span className="text-gold-dark font-serif text-lg">♀</span>
              </div>
            </div>
            <h3 className="font-serif text-lg md:text-2xl text-foreground mb-2 whitespace-nowrap">
              Sofia Putri Amalia, S.Ak.
            </h3>
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
              Putri dari<br />
              Bapak Wahyudi (Alm.) & Ibu Umi Fadhilah
            </p>
          </motion.div>
        </div>

        {/* Desktop heart divider */}
        <motion.div 
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="hidden md:flex items-center justify-center mt-12"
        >
          <div className="flex items-center gap-4">
            <span className="h-px w-16 bg-gold/50" />
            <Heart className="h-8 w-8 text-gold fill-gold/50" />
            <span className="h-px w-16 bg-gold/50" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
