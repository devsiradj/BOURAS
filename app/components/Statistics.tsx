'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState, useEffect } from 'react'

const stats = [
  { label: 'طالب', value: 1200 },
  { label: 'معلم', value: 80 },
  { label: 'فصل دراسي', value: 40 },
  { label: 'نسبة النجاح', value: 98 },
]

const Counter = ({ value, duration = 2 }) => {
  const [count, setCount] = useState(0)
  const [ref, inView] = useInView({ triggerOnce: true })

  useEffect(() => {
    if (inView) {
      let start = 0
      const end = parseInt(value.toString(), 10)
      const incrementTime = (duration / end) * 1000

      const timer = setInterval(() => {
        start += 1
        setCount(start)
        if (start === end) clearInterval(timer)
      }, incrementTime)

      return () => clearInterval(timer)
    }
  }, [value, duration, inView])

  return <span ref={ref}>{count}</span>
}

export default function Statistics() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section className="py-24 md:py-32 bg-gradient-to-br from-gray-50 via-white to-blue-50" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl md:text-7xl font-bold text-gray-900 mb-4">إنجازاتنا</h2>
          <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-blue-600 mx-auto rounded-full mb-6" />
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">أرقام تعكس التزامنا بالتميز والإنجاز الأكاديمي</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-t-4 border-blue-500"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ translateY: -8 }}
            >
              <motion.div
                className="text-7xl font-bold bg-gradient-to-br from-blue-500 to-blue-700 bg-clip-text text-transparent mb-4"
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ type: 'spring', stiffness: 100, delay: index * 0.1 + 0.2 }}
              >
                <Counter value={stat.value} />
                {stat.label === 'نسبة النجاح' && '%'}
              </motion.div>
              <div className="text-xl text-gray-700 font-bold">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
