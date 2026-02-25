"use client"

import { useEffect } from "react"
import { motion, useAnimation, type Variants } from "framer-motion"
import { useInView } from "react-intersection-observer"

const aboutInfo = [
  { year: 1998, event: "تأسست الثانوية" },
  { year: null, event: "موقع استراتيجي في حامة بوزيان، قسنطينة" },
  { year: null, event: "نظام الدراسة نصف داخلي لراحة الطلاب" },
  { year: null, event: "مساحة شاسعة تبلغ 7200 متر مربع" },
]

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.5,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 10,
    },
  },
}

const dotVariants: Variants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: [0, 1.2, 1],
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 500,
      damping: 15,
    },
  },
}

const textVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 10,
      delay: 0.2,
    },
  },
}

export default function About() {
  const controls = useAnimation()
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  useEffect(() => {
    if (inView) {
      controls.start("visible")
    }
  }, [controls, inView])

  return (
    <section id="about" className="relative py-24 md:py-32 bg-white overflow-hidden" dir="rtl">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-7xl font-bold text-gray-900 mb-4">
            من نحن
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-blue-600 mx-auto rounded-full mb-6" />
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">نسعى لبناء جيل متعلم قادر على قيادة المستقبل</p>
        </motion.div>
        <motion.p
          className="text-lg text-gray-700 mb-16 text-center max-w-4xl mx-auto leading-relaxed bg-blue-50 p-8 rounded-2xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          ثانوية بوراس عبد الرحمان هي مؤسسة تعليمية رائدة في قسنطينة، تسعى لتوفير تعليم عالي الجودة وتنمية قادة المستقبل. نحن نفخر بتاريخنا العريق وتطلعنا المستمر نحو الابتكار في التعليم.
        </motion.p>
      </div>
      <div ref={ref} className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {aboutInfo.map((info, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-white to-blue-50 rounded-2xl p-8 text-center shadow-md hover:shadow-xl hover:border-blue-200 transition-all duration-300 border border-gray-200"
              whileHover={{ translateY: -8 }}
            >
              {index === 0 && (
                <>
                  <div className="text-5xl font-bold bg-gradient-to-r from-blue-500 to-blue-700 bg-clip-text text-transparent mb-3">1998</div>
                  <p className="text-gray-700 font-bold text-lg">{info.event}</p>
                </>
              )}
              {index !== 0 && (
                <p className="text-gray-700 font-medium leading-relaxed text-base">{info.event}</p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
