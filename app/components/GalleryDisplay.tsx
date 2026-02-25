"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { useAdmin } from "@/app/contexts/AdminContext"
import { Megaphone } from "lucide-react"

interface Announcement {
  id: string
  data: string
  uploadedAt: number
}

export default function AnnouncementsDisplay() {
  const { galleryImages } = useAdmin()
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  if (galleryImages.length === 0) {
    return null
  }

  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-gray-900 to-gray-800 overflow-hidden" dir="rtl">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-4">الإعلانات والأخبار</h2>
          <div className="h-1 w-24 bg-gradient-to-r from-blue-400 to-blue-600 mx-auto rounded-full mb-6" />
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">آخر أخبار وإعلانات الثانوية المهمة</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              className="relative h-80 rounded-2xl overflow-hidden cursor-pointer group shadow-xl hover:shadow-2xl transition-all duration-300"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              onClick={() => setSelectedImage(image.data)}
              whileHover={{ translateY: -8 }}
            >
              <Image
                src={image.data}
                alt="إعلان إداري"
                fill
                className="object-cover group-hover:scale-125 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/0 group-hover:from-black/90 transition-all duration-300" />
              <div className="absolute inset-0 flex flex-col items-end justify-end p-6">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-3 rounded-full font-bold hover:shadow-lg hover:shadow-blue-500/50 transition-all">
                    عرض الإعلان
                  </button>
                </div>
              </div>
              <div className="absolute top-4 right-4 bg-gradient-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-full text-sm font-bold">
                جديد
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-95 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              className="relative max-w-4xl w-full h-[85vh]"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selectedImage}
                alt="إعلان إداري"
                fill
                className="object-contain"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 text-white text-3xl font-light w-12 h-12 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                ×
              </button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
