'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'

const teamMembers = [
  {
    name: "ABHINAV RISHI",
    role: "Founder, CEO",
    image: "/team/Abhinav.png",
    position: "center 15%",
    showRole: true,
  },
  {
    name: "V S SAI SIDDARDH",
    role: "Co-founder, Director",
    image: "/team/siddardha.png",
    position: "75% 10%",
    showRole: true,
  },
  {
    name: "SHLOK KARN",
    role: "Co-founder, CTO",
    image: "/team/shlok.jpeg",
    position: "center 10%",
    showRole: true,
  },
  {
    name: "SUHAS",
    image: "/team/suhas.png",
    position: "center 10%",
    showRole: false,
  },
  {
    name: "C. TARAN TEJA",
    image: "/team/taran.jpeg",
    position: "center 15%",
    showRole: false,
  },
  {
    name: "SHABNAM NISHA",
    image: "/team/Shabnam.jpeg",
    position: "center 85%",
    showRole: false,
  },
  {
    name: "SREESHITH",
    image: "/team/sreeshith.png",
    position: "center 10%",
    showRole: false,
  },
  {
    name: "SHIVANI",
    image: "/team/shivani.jpeg",
    position: "center 15%",
    showRole: false,
  },
  {
    name: "ARJUN J",
    image: "/team/ARJUN.png",
    position: "center 10%",
    showRole: false,
  },
  {
    name: "NAVYA",
    image: "/team/NAVYA.jpeg",
    position: "center 15%",
    showRole: false,
  },
]

const TeamMemberCard = ({
  member,
  index,
  isVisible,
}: {
  member: (typeof teamMembers)[0]
  index: number
  isVisible: boolean
}) => {
  const [imageSrc, setImageSrc] = React.useState(member.image)

  const handleImageError = () => {
    const extensions = ['.jpg', '.jpeg', '.png', '.webp']
    const currentExtIndex = extensions.findIndex((ext) =>
      imageSrc.toLowerCase().endsWith(ext)
    )

    if (currentExtIndex !== -1 && currentExtIndex < extensions.length - 1) {
      const base = imageSrc.substring(0, imageSrc.lastIndexOf('.'))
      setImageSrc(base + extensions[currentExtIndex + 1])
    } else if (imageSrc !== '/placeholder-user.jpg') {
      setImageSrc('/placeholder-user.jpg')
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.4) }}
      className="flex flex-col items-center group w-full"
    >
      <div className="relative w-full aspect-[3/4] max-h-[220px] sm:max-h-[280px] md:max-h-[340px] lg:max-h-[380px] mb-6 sm:mb-8">
        <div className="absolute -bottom-3 sm:-bottom-4 left-1/2 -translate-x-1/2 z-20 w-[92%] pointer-events-none">
          <div className="py-2 px-3 sm:py-2.5 sm:px-4 rounded-full text-center font-bold text-[10px] sm:text-[11px] md:text-[12px] tracking-wide sm:tracking-widest shadow-xl border border-black/10 bg-white text-black uppercase leading-tight">
            {member.name}
          </div>
        </div>

        <div className="w-full h-full rounded-lg sm:rounded-xl overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 border border-white/10 group-hover:border-white/30 bg-zinc-900/50">
          <img
            src={imageSrc}
            alt={member.name}
            className="w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-105"
            style={{ objectPosition: member.position }}
            onError={handleImageError}
            loading="lazy"
          />
        </div>
      </div>

      {member.showRole && member.role && (
        <p className="text-xs sm:text-sm text-muted-foreground text-center px-1 leading-snug">
          {member.role}
        </p>
      )}
    </motion.div>
  )
}

export default function TeamSection() {
  const { ref, isVisible } = useScrollAnimation({
    threshold: 0.05,
    rootMargin: '0px 0px 0px 0px',
    once: true,
  })

  return (
    <section
      className="py-16 sm:py-20 md:py-32 bg-transparent text-white relative overflow-x-hidden"
      ref={ref}
    >
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] select-none overflow-hidden">
        <h2 className="text-[28vw] sm:text-[22vw] md:text-[20vw] font-black tracking-tighter whitespace-nowrap">
          VEIXON.Tech
        </h2>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
        <div className="mb-10 sm:mb-16 md:mb-20 text-center">
          <h2 className="text-2xl sm:text-4xl md:text-6xl font-bold tracking-tighter inline-flex flex-wrap justify-center gap-x-3 sm:gap-x-4 items-baseline">
            <span className="border-b-2 sm:border-b-4 border-white pb-1">OUR TEAM</span>
            <span className="bg-[#2962FF] px-3 sm:px-4 py-1 skew-x-[-12deg] italic text-xl sm:text-3xl md:text-5xl">
              <span className="skew-x-[12deg] inline-block">ROLES</span>
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-3 gap-y-8 sm:gap-x-6 sm:gap-y-12 md:gap-x-8 md:gap-y-16">
          {teamMembers.map((member, index) => (
            <TeamMemberCard
              key={member.name}
              member={member}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
