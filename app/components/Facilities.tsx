"use client"

import type React from "react"

import { useState, useRef } from "react"
import { motion, AnimatePresence, useInView } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"

const facilities = [
  {
    name: "30 قاعة دراسية",
    icon: "🏫",
    image: "",
    description: "قاعات دراسية واسعة مصممة للتعلم الفعال.",
  },
  {
    name: "8 مختبرات علمية",
    icon: "🧪",
    image: "",
    description: "مختبرات علمية متطورة مجهزة بالكامل لإجراء التجارب العملية في الفيزياء والكيمياء والأحياء.",
  },
  {
    name: "3 ورش عمل",
    icon: "🛠️",
    image: "",
    description: "ورش عمل مجهزة للمشاريع العملية وتطوير المهارات التقنية والحرفية.",
  },
  {
    name: "2 مختبر إعلام آلي",
    icon: "💻",
    image: "",
    description: "مختبرات حاسوب حديثة مزودة بأحدث التقنيات لتعليم المهارات الرقمية.",
  },
  {
    name: "مطعم",
    icon: "🍽️",
    image: "",
    description: "كافيتيريا تقدم مجموعة متنوعة من الوجبات اللذيذة.",
  },
  {
    name: "قاعة علاج",
    icon: "🏥",
    image: "",
    description: "غرفة طبية لصحة الطلاب ورفاهيتهم.",
  },
  {
    name: "مكتبة",
    icon: "📚",
    image: "",
    description: "مكتبة غنية بمجموعة واسعة من الموارد.",
  },
  {
    name: "12 مكتب إداري",
    icon: "🏢",
    image: "",
    description: "مكاتب إدارية للإدارة الفعالة.",
  },
  {
    name: "قاعة اجتماعات",
    icon: "🤝",
    image: "",
    description: "قاعات اجتماعات للمؤتمرات والتجمعات.",
  },
  {
    name: "قاعة رياضة",
    icon: "🏋️",
    image: "",
    description: "مركز لياقة بدنية لتعزيز نمط حياة صحي.",
  },
]

export default function Facilities() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % facilities.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + facilities.length) % facilities.length)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      nextSlide()
    } else if (e.key === "ArrowRight") {
      prevSlide()
    }
  }

  return (
    <section id="facilities" className="py-24 md:py-32 bg-gradient-to-b from-white to-gray-50" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl md:text-7xl font-bold text-gray-900 mb-4">مرافقنا</h2>
          <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-blue-600 mx-auto rounded-full mb-6" />
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">حياة الطلاب النابضة والبيئة التعليمية المتطورة</p>
        </motion.div>
        <motion.div
          className="relative h-[600px] overflow-hidden"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={currentIndex}
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0, rotateY: -90 }}
              animate={{ opacity: 1, rotateY: 0 }}
              exit={{ opacity: 0, rotateY: 90 }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-white rounded-lg shadow-xl overflow-hidden max-w-4xl w-full">
                <div className="relative w-full h-80 bg-gray-200 flex items-center justify-center">
                  {facilities[currentIndex].image ? (
                    <Image
                      src={facilities[currentIndex].image}
                      alt={facilities[currentIndex].name}
                      fill
                      sizes="(max-width: 768px) 100vw, 800px"
                      className="object-cover"
                      onLoad={() => setIsLoading(false)}
                    />
                  ) : (
                    <p className="text-gray-500 text-lg">سيتم إضافة صورة قريباً</p>
                  )}
                </div>
                <div className="p-8 rtl">
                  <h3 className="text-2xl font-bold mb-4 text-black">{facilities[currentIndex].name}</h3>
                  <p className="text-gray-800 text-lg text-right">{facilities[currentIndex].description}</p>
                  <p className="text-4xl mt-4">{facilities[currentIndex].icon}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-md text-black hover:bg-gray-100 transition-colors duration-300"
            aria-label="السابق"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-md text-black hover:bg-gray-100 transition-colors duration-300"
            aria-label="التالي"
          >
            <ChevronRight size={24} />
          </button>
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {facilities.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                  currentIndex === index ? "bg-blue-600" : "bg-gray-300"
                }`}
                aria-label={`انتقل إلى المرفق ${index + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
