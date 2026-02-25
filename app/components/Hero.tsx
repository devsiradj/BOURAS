"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ChevronDown } from "lucide-react"
import { useRef, useState, useEffect } from "react"
import Image from "next/image"

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  const calculateButtonTransform = (x: number, y: number) => {
    if (!ref.current) return ""
    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    const distanceX = x - centerX
    const distanceY = y - centerY
    const distance = Math.sqrt(distanceX ** 2 + distanceY ** 2)
    const maxDistance = 200

    if (distance < maxDistance) {
      const strength = (maxDistance - distance) / maxDistance
      const moveX = distanceX * strength * 0.5
      const moveY = distanceY * strength * 0.5
      return `translate3d(${moveX}px, ${moveY}px, 0)`
    }
    return ""
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className={`transition-opacity duration-1000 ${isLoaded ? "opacity-100" : "opacity-0"}`}>
          <Image
            src="/school-building.jpg"
            alt="ثانوية بوراس عبد الرحمان"
            fill
            priority
            quality={90}
            sizes="100vw"
            style={{ objectFit: "cover" }}
            onLoad={() => setIsLoaded(true)}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-white" />
      </div>
      <div className="relative z-20 text-center max-w-5xl mx-auto px-4 md:px-8 py-24">
        <motion.div
          className="mb-8 inline-block"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20">
            <p className="text-white text-sm md:text-base font-medium">مؤسسة تعليمية رائدة</p>
          </div>
        </motion.div>
        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 text-white leading-tight"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          ثانوية بوراس<br className="hidden md:block" />عبد الرحمان
        </motion.h1>
        <motion.p
          className="text-lg md:text-2xl mb-12 text-white/90 font-light max-w-3xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          تنمية العقول والمواهب وإلهام القادة المستقبليين في قلب قسنطينة
        </motion.p>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="relative"
        >
          <Link
            href="#about"
            className="inline-block px-8 md:px-12 py-4 rounded-full font-bold text-lg bg-gradient-to-r from-blue-500 to-blue-700 text-white hover:shadow-xl hover:shadow-blue-500/50 transition-all duration-300 backdrop-blur-sm border border-blue-400/50 relative z-30"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })
            }}
            style={{
              transform: calculateButtonTransform(mousePosition.x, mousePosition.y),
              transition: "transform 0.3s ease-out, box-shadow 0.3s ease-out",
            }}
            aria-label="اكتشف المزيد عن ثانويتنا"
          >
            <span className="relative z-30">اكتشف ثانويتنا</span>
            <motion.div
              className="absolute inset-0 bg-blue-600 rounded-full"
              initial={{ opacity: 0.8 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
            <motion.div
              className="absolute inset-0 rounded-full opacity-75"
              animate={{
                boxShadow: ["0 0 20px 5px #3b82f6", "0 0 25px 7px #3b82f6", "0 0 20px 5px #3b82f6"],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 text-popover-foreground"
              animate={{
                boxShadow: ["0 0 30px 10px #3b82f6", "0 0 40px 15px #3b82f6", "0 0 30px 10px #3b82f6"],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
          </Link>
        </motion.div>
      </div>
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}
      >
        <ChevronDown size={40} className="text-white" />
      </motion.div>
    </section>
  )
}
