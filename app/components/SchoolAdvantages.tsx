"use client"

import { useState, useRef } from "react"
import { motion, AnimatePresence, useInView } from "framer-motion"
import { BookOpen, Users, Microscope, Bus } from "lucide-react"

const advantages = [
  {
    name: "التجهيز العلمي",
    description:
      "تتوفر الثانوية على تجهيز علمي متكامل يساهم في تعزيز مهارات الطلاب العلمية، من خلال مختبرات مجهزة بأحدث الأدوات والتقنيات التعليمية.",
    icon: Microscope,
  },
  {
    name: "تنوع الشعب",
    description:
      "تضمّ المؤسسة شعبًا تقنية مثل الهندسة الكهربائية والهندسة الميكانيكية، وشعبًا علمية مثل شعبة الرياضيات، إضافةً إلى شعب أدبية تُنمّي مهارات اللغات والفكر، مما يتيح للطلاب خيارات واسعة لتطوير قدراتهم وفق ميولهم.",
    icon: BookOpen,
  },
  {
    name: "الغذاء",
    description:
      "توفر البلدية خدمات النقل المدرسي لتسهيل وصول التلاميذ، بالإضافة إلى تقديم وجبات غذائية متوازنة تلبي احتياجاتهم الصحية خلال اليوم الدراسي.",
    icon: Bus,
  },
  {
    name: "الانضباط العام",
    description:
      "تتميز المؤسسة بالانضباط العام الذي يعكس التزام الطلاب والطاقم التربوي بالقواعد واللوائح، مما يساهم في خلق بيئة تعليمية مثالية.",
    icon: Users,
  },
]

export default function SchoolAdvantages() {
  const [selectedAdvantage, setSelectedAdvantage] = useState(advantages[0])
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section id="advantages" className="py-24 md:py-32 bg-gradient-to-br from-white via-blue-50 to-white" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl md:text-7xl font-bold text-gray-900 mb-4">الامتيازات</h2>
          <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-blue-600 mx-auto rounded-full mb-6" />
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">ما يجعل ثانويتنا الخيار الأمثل للتعليم المتميز</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {advantages.map((advantage, index) => (
            <motion.button
              key={advantage.name}
              onClick={() => setSelectedAdvantage(advantage)}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative group text-right p-8 rounded-2xl transition-all duration-300 h-full overflow-hidden ${
                selectedAdvantage.name === advantage.name
                  ? "bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-2xl shadow-blue-500/50"
                  : "bg-white text-gray-900 border-2 border-gray-200 hover:border-blue-400 hover:shadow-lg"
              }`}
              whileHover={{ translateY: -8 }}
            >
              <div className="relative z-10">
                <div className={`mb-4 text-4xl transition-all duration-300 ${selectedAdvantage.name === advantage.name ? "scale-110" : "group-hover:scale-110"}`}>
                  <advantage.icon className="w-12 h-12 ml-auto" />
                </div>
                <h3 className="text-xl font-bold mb-3">{advantage.name}</h3>
                <p className={`text-sm leading-relaxed transition-opacity duration-300 ${selectedAdvantage.name === advantage.name ? "opacity-100" : "opacity-75 group-hover:opacity-100"}`}>
                  {advantage.description}
                </p>
              </div>
              {selectedAdvantage.name !== advantage.name && (
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-600 opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
              )}
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}
