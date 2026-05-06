'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, Send, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'
import { toast } from 'sonner'
// 1. Import Supabase Client
import { createClient } from '@supabase/supabase-js'

// 2. Inisialisasi Supabase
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

export function GuestBook() {
  // 3. State menggunakan data dari database (mulai dengan array kosong)
  const [messages, setMessages] = useState<any[]>([])
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  // 4. Fungsi untuk mengambil pesan dari Supabase
  const fetchMessages = async () => {
    try {
      const { data, error } = await supabase
        .from('guestbook')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (error) throw error
      setMessages(data || [])
    } catch (error: any) {
      console.error('Error fetching messages:', error.message)
    }
  }

  // Ambil data saat komponen pertama kali muncul
  useEffect(() => {
    fetchMessages()
  }, [])

  // 5. Fungsi Submit ke Database
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!name.trim() || !message.trim()) {
      toast.error('Mohon lengkapi nama dan ucapan Anda')
      return
    }

    setIsSubmitting(true)
    
    try {
      const { error } = await supabase
        .from('guestbook')
        .insert([
          { 
            name: name.trim(), 
            message: message.trim() 
          }
        ])

      if (error) throw error
      
      toast.success('Ucapan Terkirim', {
        description: 'Terima kasih atas doa dan ucapannya!',
      })

      setName('')
      setMessage('')
      // Refresh data agar pesan baru muncul di daftar
      fetchMessages()
    } catch (error: any) {
      console.error('Error:', error.message)
      toast.error('Gagal mengirim ucapan')
    } finally {
      setIsSubmitting(false)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  }

  return (
    <section className="py-20 px-6 bg-secondary/30">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={fadeUpVariants}
        className="max-w-2xl mx-auto"
      >
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
            <MessageCircle className="h-8 w-8 text-primary" />
          </div>
          <p className="text-sm uppercase tracking-[0.3em] text-primary/70 mb-4">
            Buku Tamu
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
            Kirim Ucapan & Doa
          </h2>
          <p className="text-muted-foreground">
            Berikan ucapan dan doa terbaik Anda untuk kedua mempelai.
          </p>
        </div>

        <Card className="border-border/50 bg-card/80 backdrop-blur-sm mb-8">
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Input
                  placeholder="Nama Anda"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-background border-border"
                />
              </div>
              <div className="space-y-2">
                <Textarea
                  placeholder="Tulis ucapan dan doa Anda di sini..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  className="bg-background border-border resize-none"
                />
              </div>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {isSubmitting ? 'Mengirim...' : 'Kirim Ucapan'}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
          <AnimatePresence mode="popLayout">
            {messages.length > 0 ? (
              messages.map((msg, index) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                >
                  <Card className="border-border/30 bg-card/50">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <User className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <h4 className="font-medium text-foreground truncate">
                              {msg.name}
                            </h4>
                            <span className="text-xs text-muted-foreground flex-shrink-0">
                              {formatDate(msg.created_at)}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {msg.message}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))
            ) : (
              <div className="text-center py-10 text-muted-foreground">
                Belum ada ucapan. Jadilah yang pertama!
              </div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  )
}