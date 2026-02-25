"use client"

import { motion } from "framer-motion"
import { Facebook, Twitter, Instagram, ArrowUp } from "lucide-react"
import { useState, useEffect } from "react"

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  return (
    <motion.footer
      className="bg-gradient-to-b from-gray-950 to-gray-900 text-white py-20 md:py-28 relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-blue-600/10 to-transparent pointer-events-none" />
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">ثانوية بوراس</h3>
            <p className="text-gray-400 text-sm leading-relaxed">مؤسسة تعليمية رائدة في قسنطينة، نسعى لتوفير تعليم عالي الجودة وتنمية قادة المستقبل.</p>
            <div className="mt-6 flex gap-4">
              <motion.a
                href="#"
                className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center hover:shadow-lg hover:shadow-blue-500/50 transition-all"
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
              >
                <Facebook size={18} />
              </motion.a>
              <motion.a
                href="#"
                className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center hover:shadow-lg hover:shadow-blue-500/50 transition-all"
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
              >
                <Twitter size={18} />
              </motion.a>
              <motion.a
                href="#"
                className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center hover:shadow-lg hover:shadow-blue-500/50 transition-all"
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
              >
                <Instagram size={18} />
              </motion.a>
            </div>
          </motion.div>
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-lg font-bold mb-6">الأقسام</h3>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="text-gray-400 hover:text-blue-400 transition duration-300 flex items-center gap-2">
                  <span className="w-1 h-1 bg-blue-500 rounded-full"></span>
                  عن الثانوية
                </a>
              </li>
              <li>
                <a href="#facilities" className="text-gray-400 hover:text-blue-400 transition duration-300 flex items-center gap-2">
                  <span className="w-1 h-1 bg-blue-500 rounded-full"></span>
                  المرافق
                </a>
              </li>
              <li>
                <a href="#advantages" className="text-gray-400 hover:text-blue-400 transition duration-300 flex items-center gap-2">
                  <span className="w-1 h-1 bg-blue-500 rounded-full"></span>
                  الامتيازات
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-blue-400 transition duration-300 flex items-center gap-2">
                  <span className="w-1 h-1 bg-blue-500 rounded-full"></span>
                  اتصل بنا
                </a>
              </li>
            </ul>
          </motion.div>
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.35 }}
          >
            <h3 className="text-lg font-bold mb-6">معلومات</h3>
            <ul className="space-y-3">
              <li className="text-gray-400 text-sm">
                <span className="font-semibold text-white">الموقع:</span><br />
                حامة بوزيان، قسنطينة
              </li>
              <li className="text-gray-400 text-sm">
                <span className="font-semibold text-white">الهاتف:</span><br />
                +213 31 XXX XXXX
              </li>
              <li className="text-gray-400 text-sm">
                <span className="font-semibold text-white">البريد:</span><br />
                info@bouraas.edu.dz
              </li>
            </ul>
          </motion.div>
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-lg font-bold mb-6">ساعات العمل</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li>
                <span className="font-semibold text-white">الأحد - الخميس:</span><br />
                8:00 صباحاً - 4:00 مساءً
              </li>
              <li>
                <span className="font-semibold text-white">الجمعة - السبت:</span><br />
                مغلق
              </li>
            </ul>
          </motion.div>
        </div>
        <motion.div
          className="border-t border-gray-800/50 pt-12 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm">
            <p className="text-gray-400">&copy; {new Date().getFullYear()} ثانوية بوراس عبد الرحمان. جميع الحقوق محفوظة.</p>
            <p className="text-gray-500">تم التطوير بواسطة <span className="text-blue-400 font-semibold">Siradj Eddine Meziani / Walid Chkired / Zaki Abbassi</span></p>
          </div>
        </motion.div>
      </div>

      {/* Scroll to top button */}
      <motion.button
        className={`fixed bottom-8 left-8 bg-blue-600 hover:bg-blue-700 text-white w-12 h-12 rounded-full shadow-lg z-50 flex items-center justify-center transition-opacity duration-300 ${
          showScrollTop ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={scrollToTop}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="العودة إلى الأعلى"
      >
        <ArrowUp size={20} />
      </motion.button>
    </motion.footer>
  )
}
