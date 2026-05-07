'use client'

import { motion } from 'framer-motion'
import { MapPin, Calendar, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

const fadeUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' }
  }
}

const events = [
  {
    title: 'Akad Nikah & Resepsi',
    date: 'Jumat, 29 Mei 2026',
    time: '09:00 WIB - Selesai',
    location: 'Kediaman Mempelai Putri',
    address: 'Jl. Pattimura V Perumahan PGRI Blok D No. 54 Jombang',
    mapLink: 'https://maps.app.goo.gl/gukaXPfVKQsPnfh66',
  },
  {
    title: 'Unduh Mantu',
    date: 'Sabtu, 30 Mei 2026',
    time: '09:00 WIB - Selesai',
    location: 'Kediaman Mempelai Pria',
    address: 'Dsn.Brejel Lor RT.01 RW.10, Ds.Pucuk, Kec.Dawarblandong, Mojokerto',
    mapLink: 'https://maps.app.goo.gl/vUr8wscZdFSNCSy28',
  },
]

export function Events() {
  return (
    <section className="py-20 px-6">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={fadeUpVariants}
        className="max-w-4xl mx-auto"
      >
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-[0.3em] text-primary/70 mb-4">
            Save The Date
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground">
            Waktu & Tempat
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {events.map((event, index) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              <Card className="h-full border-border/50 bg-card/80 backdrop-blur-sm hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6 md:p-8 text-center">
                  <h3 className="font-serif text-2xl text-foreground mb-6">
                    {event.title}
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-center gap-3 text-muted-foreground">
                      <Calendar className="h-5 w-5 text-gold" />
                      <span>{event.date}</span>
                    </div>
                    
                    <div className="flex items-center justify-center gap-3 text-muted-foreground">
                      <Clock className="h-5 w-5 text-gold" />
                      <span>{event.time}</span>
                    </div>
                    
                    <div className="flex items-center justify-center gap-3 text-muted-foreground">
                      <MapPin className="h-5 w-5 text-gold" />
                      <span>{event.location}</span>
                    </div>
                    {event.address && (
                      <p className="text-xs text-muted-foreground mt-[-8px] max-w-[200px] mx-auto italic">
                        {event.address}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 pt-6 border-t border-border/50">
                    <Button
                      variant="outline"
                      className="w-full border-primary/30 text-primary hover:bg-primary/10"
                      asChild
                    >
                      <a 
                        href={event.mapLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                      >
                        <MapPin className="mr-2 h-4 w-4" />
                        Lihat Lokasi
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
