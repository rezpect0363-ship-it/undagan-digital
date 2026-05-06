'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Card, CardContent } from '@/components/ui/card'
import { toast } from 'sonner'
// 1. Import Client Supabase
import { createClient } from '@supabase/supabase-js'

// 2. Inisialisasi Koneksi (Data Verbatim dari Screenshot kamu)
const supabaseUrl = 'https://lbzzpdykhyxqqkqwhyyp.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxienpwZHlraHl4cXFrcXdoeXlwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgwMzYyOTIsImV4cCI6MjA5MzYxMjI5Mn0.R-7I0V_rD6MDVCxcc7HVq0QRb9gR7rxP_v5nQHIW_7U'
const supabase = createClient(supabaseUrl, supabaseAnonKey)

const fadeUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' }
  }
}

export function RSVP() {
  const [name, setName] = useState('')
  const [attendance, setAttendance] = useState('')
  const [guests, setGuests] = useState('1')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!name || !attendance) {
      toast.error('Mohon lengkapi semua data')
      return
    }

    setIsSubmitting(true)
    
    try {
      // 3. Proses Simpan Data ke Tabel 'rsvp' (Sesuai image_a21532.png)
      const { error } = await supabase
        .from('rsvp')
        .insert([
          { 
            name: name, 
            attendance: attendance, 
            guests: attendance === 'hadir' ? parseInt(guests) : 0 
          },
        ])

      if (error) throw error

      setIsSubmitted(true)
      toast.success('Konfirmasi Berhasil', {
        description: 'Terima kasih, data Anda telah tersimpan.',
      })
    } catch (error: any) {
      console.error('Error:', error)
      toast.error('Gagal menyimpan data ke database.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <section className="py-20 px-6">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="max-w-md mx-auto text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-6">
            <CheckCircle2 className="h-10 w-10 text-primary" />
          </div>
          <h3 className="font-serif text-2xl text-foreground mb-4">Terima Kasih!</h3>
          <p className="text-muted-foreground">Konfirmasi kehadiran Anda telah kami terima.</p>
        </motion.div>
      </section>
    )
  }

  return (
    <section className="py-20 px-6" id="rsvp">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariants} className="max-w-lg mx-auto">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-[0.3em] text-primary/70 mb-4">RSVP</p>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">Konfirmasi Kehadiran</h2>
        </div>

        <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
          <CardContent className="p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Nama Lengkap</Label>
                <Input 
                  id="name" 
                  placeholder="Masukkan nama Anda" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                />
              </div>

              <div className="space-y-3">
                <Label>Konfirmasi Kehadiran</Label>
                <RadioGroup value={attendance} onValueChange={setAttendance}>
                  <div className="flex items-center space-x-3 p-3 rounded-lg border border-border">
                    <RadioGroupItem value="hadir" id="hadir" />
                    <Label htmlFor="hadir" className="flex-1 cursor-pointer">Ya, saya akan hadir</Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg border border-border">
                    <RadioGroupItem value="tidak" id="tidak" />
                    <Label htmlFor="tidak" className="flex-1 cursor-pointer">Maaf, saya tidak bisa hadir</Label>
                  </div>
                </RadioGroup>
              </div>

              {attendance === 'hadir' && (
                <div className="space-y-2">
                  <Label htmlFor="guests">Jumlah Tamu</Label>
                  <Input 
                    id="guests" 
                    type="number" 
                    min="1" 
                    max="5" 
                    value={guests} 
                    onChange={(e) => setGuests(e.target.value)} 
                  />
                </div>
              )}

              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting ? 'Mengirim...' : 'Kirim Konfirmasi'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  )
}