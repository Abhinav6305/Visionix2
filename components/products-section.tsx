'use client'
import React from 'react'
import { Card } from '@/components/ui/card'
import { TextEffect } from "@/components/motion-primitives/text-effect";
import { useScrollAnimation } from '@/hooks/use-scroll-animation'
import { motion } from 'framer-motion'

const products = [
  {
    name: 'VEIXON',
    highlight: 'DECISIONS',
    description: 'An AI powered business intelligence platform specifically engineered for SMBs.',
    status: 'Upcoming Product',
    statusStyle: 'bg-primary/10 border-primary/20 text-primary',
  },
  {
    name: 'VEXION',
    highlight: 'CO FOUNDER',
    description: 'An AI co-founder platform to help entrepreneurs build and scale their ventures.',
    status: 'Development',
    statusStyle: 'bg-amber-500/10 border-amber-500/20 text-amber-400',
  },
  {
    name: 'DAYZERO',
    highlight: 'FOUNDARY',
    description: 'A launchpad for founders to turn ideas into products from day zero.',
    status: 'Launching Soon',
    statusStyle: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
  },
]

export default function ProductsSection() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="py-24 md:py-32 bg-transparent text-white relative overflow-hidden" ref={ref}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16">
          <TextEffect
            preset="fade-in-blur"
            speedSegment={0.3}
            as="h2"
            className="text-balance text-4xl md:text-5xl font-semibold mb-4">
            Our Products
          </TextEffect>
          <TextEffect
            per="line"
            preset="fade-in-blur"
            speedSegment={0.3}
            delay={0.3}
            as="p"
            className="text-lg text-muted-foreground max-w-2xl">
            Cutting-edge solutions designed to transform your business and drive growth
          </TextEffect>
        </div>

        <div className="grid gap-8 max-w-4xl mx-auto">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, type: 'spring', delay: index * 0.15 }}>
              <Card className="p-12 border border-white/10 bg-zinc-900/50 backdrop-blur-xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-50" />
                
                <div className="relative z-10 text-center">
                  <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-bold uppercase tracking-widest mb-8 ${product.statusStyle}`}>
                    {product.status}
                  </div>
                  
                  <h3 className="text-4xl md:text-6xl font-black tracking-tighter mb-6 text-white italic">
                    {product.name} <span className="text-primary">{product.highlight}</span>
                  </h3>
                  
                  <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-medium">
                    {product.description}
                  </p>
                  
                  <div className="mt-12 flex justify-center gap-4">
                    <div className="h-1 w-24 bg-gradient-to-r from-transparent via-primary to-transparent" />
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
