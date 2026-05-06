'use client'

import { motion } from 'framer-motion'

const images = [
  { id: 1, src: '/lamaran.jpeg', alt: 'Moment 1' },
  { id: 2, src: '/watu jengger.jpeg', alt: 'Moment 2' },
  { id: 3, src: '/pudak blitar.jpeg', alt: 'Moment 3' },
  { id: 4, src: '/lorokan.jpeg', alt: 'Moment 4' },
  { id: 5, src: '/cendono.jpeg', alt: 'Moment 5' },
  { id: 6, src: '/putuk siwur.jpeg', alt: 'Moment 6' },
]

// Pastikan ada kata 'export' sebelum 'function Gallery'
export function Gallery() {
  return (
    <section className="py-20 px-6 bg-background" id="gallery">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-[0.3em] text-primary/70 mb-4">Our Memories</p>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">Galeri Foto</h2>
          <div className="h-1 w-20 bg-primary/30 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((image) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
              className="relative aspect-square overflow-hidden rounded-xl shadow-md border-4 border-white"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="object-cover w-full h-full transition-transform duration-500 hover:scale-110"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}