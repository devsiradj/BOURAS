"use client"

import Link from "next/link"
import { Menu, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"
import Image from "next/image"
import Navigation from "./Navigation"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <motion.header
      className="fixed w-full z-50 transition-all duration-300"
      initial={{ backgroundColor: "rgba(255, 255, 255, 0)" }}
      animate={{
        backgroundColor: isScrolled ? "rgba(255, 255, 255, 0.98)" : "rgba(255, 255, 255, 0)",
        backdropFilter: isScrolled ? "blur(10px)" : "blur(0px)",
        boxShadow: isScrolled ? "0 2px 8px rgba(0, 0, 0, 0.08)" : "none",
      }}
      transition={{ duration: 0.3 }}
    >
      <div className="container mx-auto px-4 md:px-6 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-3 group">
          <Image
            src="/school-logo.png"
            alt="شعار ثانوية بوراس عبد الرحمان"
            width={40}
            height={40}
            className="w-10 h-10 group-hover:scale-110 transition-transform duration-300"
          />
          <span className={`text-lg font-bold transition-colors duration-300 ${
            isScrolled ? "text-gray-900" : "text-white"
          }`}>ثانوية بوراس عبد الرحمان</span>
        </Link>
        <div className="flex items-center space-x-4">
          <Navigation isScrolled={isScrolled} />
          <motion.button
            className="md:hidden text-foreground focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label={isMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>
      </div>
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-gray-900 bg-opacity-95 backdrop-blur-sm border-t border-gray-800"
          >
            <nav className="container mx-auto px-4 py-4">
              <ul className="space-y-4">
                {["الرئيسية", "عن الثانوية", "المرافق", "اتصل بنا", "الفروض والتمارين"].map((item) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Link
                      href={
                        item === "الفروض والتمارين"
                          ? "https://ahcenbourfaatask.vercel.app/"
                          : `#${item === "الرئيسية" ? "" : item.toLowerCase()}`
                      }
                      className="block py-3 text-foreground hover:text-primary transition-colors duration-200 text-lg"
                      onClick={() => setIsMenuOpen(false)}
                      {...(item === "الفروض والتمارين" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {item}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
