"use client"

import type React from "react"

import { useState, useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Phone, Mail, MapPin, Send } from "lucide-react"

export default function Contact() {
  const [formStatus, setFormStatus] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setFormStatus("جاري الإرسال...")

    // Simulate form submission
    setTimeout(() => {
      setFormStatus("شكرًا لرسالتك. سنتواصل معك قريبًا!")
      setIsSubmitting(false)

      // Reset form
      const form = e.target as HTMLFormElement
      form.reset()

      // Clear status after 5 seconds
      setTimeout(() => {
        setFormStatus("")
      }, 5000)
    }, 2000)
  }

  return (
    <section id="contact" className="py-24 md:py-32 bg-gradient-to-br from-white via-blue-50 to-white" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl md:text-7xl font-bold text-gray-900 mb-4">تواصل معنا</h2>
          <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-blue-600 mx-auto rounded-full mb-6" />
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">نحن هنا للإجابة على استفساراتك والاستماع إليك</p>
        </motion.div>
        <div className="flex flex-wrap -mx-4">
          <motion.div
            className="w-full md:w-1/2 px-4 mb-8 md:mb-0"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-xl border border-blue-100">
              <div className="mb-4">
                <label htmlFor="name" className="block text-gray-900 font-bold mb-3">
                  الاسم
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black bg-gray-50 transition-all"
                  disabled={isSubmitting}
                />
              </div>
              <div className="mb-4">
                <label htmlFor="email" className="block text-gray-900 font-bold mb-3">
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black bg-gray-50 transition-all"
                  disabled={isSubmitting}
                />
              </div>
              <div className="mb-4">
                <label htmlFor="message" className="block text-gray-900 font-bold mb-3">
                  الرسالة
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black bg-gray-50 transition-all"
                  rows={4}
                  disabled={isSubmitting}
                ></textarea>
              </div>
              <motion.button
                type="submit"
                className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300 flex items-center justify-center"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="flex items-center">
                    <svg
                      className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    جاري الإرسال...
                  </span>
                ) : (
                  <span className="flex items-center">
                    <Send className="ml-2 h-5 w-5" />
                    إرسال الرسالة
                  </span>
                )}
              </motion.button>
              {formStatus && (
                <motion.div
                  className={`mt-4 p-3 rounded-lg text-center ${
                    formStatus.includes("شكرًا") ? "bg-green-50 text-green-600" : "bg-blue-50 text-blue-600"
                  }`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  {formStatus}
                </motion.div>
              )}
            </form>
          </motion.div>
          <motion.div
            className="w-full md:w-1/2 px-4"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="bg-gray-50 rounded-xl p-8 h-full">
              <h3 className="text-2xl font-bold mb-8 text-gray-900">معلومات التواصل</h3>
              <ul className="space-y-6">
                <li className="flex items-center hover:translate-x-2 transition-transform duration-300">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center ml-4 flex-shrink-0">
                    <Phone className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">الهاتف</p>
                    <span className="text-on-light font-medium">+213 123 456 789</span>
                  </div>
                </li>
                <li className="flex items-center hover:translate-x-2 transition-transform duration-300">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center ml-4 flex-shrink-0">
                    <Mail className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">البريد الإلكتروني</p>
                    <span className="text-on-light font-medium">contact@ahsenborfaa.edu.dz</span>
                  </div>
                </li>
                <li className="flex items-center hover:translate-x-2 transition-transform duration-300">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center ml-4 flex-shrink-0">
                    <MapPin className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">العنوان</p>
                    <span className="text-on-light font-medium">الجزائر، قسنطينة، حامة بوزيان</span>
                  </div>
                </li>
              </ul>
              <div className="mt-8">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3094931.4908198146!2d11.475541787499996!3d36.4210526!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12f177e73b4be3a9%3A0xc671fb50030e76fc!2z2KvYp9mG2YjZitipINio2YjYsdin2LMg2LnYqNivINin2YTYsdit2YXYp9mG!5e1!3m2!1sar!2sdz!4v1771939864170!5m2!1sar!2sdz"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-lg shadow-md"
                  title="موقع ثانوية بوراس عبد الرحمان على الخريطة"
                ></iframe>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
