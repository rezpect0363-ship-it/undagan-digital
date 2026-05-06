'use client'

import { motion } from 'framer-motion'
import { Copy, Gift, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { toast } from 'sonner'
import { useState } from 'react'

const fadeUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' }
  }
}

const bankAccounts = [
  {
    bank: 'Bank BRI',
    accountNumber: '3503 0104 1450 534',
    accountName: 'AHMAD NAUFAL LUBABSYAH',
    logo: 'BRI',
  },
  {
    bank: 'Bank Mandiri',
    accountNumber: '1430032084475',
    accountName: 'SOFIA PUTRI AMALIA',
    logo: 'Mandiri',
  },
]

export function DigitalGift() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)

  const copyToClipboard = async (text: string, index: number) => {
    try {
      const cleanNumber = text.replace(/\s/g, '')
      await navigator.clipboard.writeText(cleanNumber)
      setCopiedIndex(index)
      toast.success('Berhasil Disalin', {
        description: `Nomor rekening ${cleanNumber} telah disalin ke clipboard`,
      })
      setTimeout(() => setCopiedIndex(null), 2000)
    } catch {
      toast.error('Gagal menyalin', {
        description: 'Silakan coba lagi',
      })
    }
  }

  return (
    <section className="py-20 px-6 bg-primary/5">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={fadeUpVariants}
        className="max-w-4xl mx-auto"
      >
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gold/20 rounded-full mb-4">
            <Gift className="h-8 w-8 text-gold" />
          </div>
          <p className="text-sm uppercase tracking-[0.3em] text-primary/70 mb-4">
            Kado Digital
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
            Kirim Hadiah
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Doa restu Anda merupakan karunia yang sangat berarti bagi kami. 
            Namun jika Anda ingin memberikan tanda kasih, kami menyediakan amplop digital.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {bankAccounts.map((account, index) => (
            <motion.div
              key={account.bank}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              <Card className="h-full border-border/50 bg-card/80 backdrop-blur-sm overflow-hidden">
                <div className="h-2 bg-gold" />
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-semibold text-foreground">
                      {account.bank}
                    </span>
                    <span className="text-xs bg-gold/20 text-gold-dark px-2 py-1 rounded">
                      {account.logo}
                    </span>
                  </div>
                  
                  <div className="bg-muted rounded-lg p-4 mb-4">
                    <p className="text-2xl font-mono text-foreground tracking-wider text-center">
                      {account.accountNumber}
                    </p>
                  </div>
                  
                  <p className="text-sm text-muted-foreground text-center mb-4">
                    a/n {account.accountName}
                  </p>

                  <Button
                    variant="outline"
                    className="w-full border-gold/30 text-foreground hover:bg-gold/10 hover:border-gold/50"
                    onClick={() => copyToClipboard(account.accountNumber, index)}
                  >
                    {copiedIndex === index ? (
                      <>
                        <CheckCircle2 className="mr-2 h-4 w-4 text-primary" />
                        Tersalin!
                      </>
                    ) : (
                      <>
                        <Copy className="mr-2 h-4 w-4" />
                        Salin Rekening
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
