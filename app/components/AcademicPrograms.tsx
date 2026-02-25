'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const programs = [
  { name: 'STEM Excellence', description: 'Our STEM program offers advanced courses in robotics, artificial intelligence, and sustainable engineering.' },
  { name: 'Liberal Arts & Humanities', description: 'Explore literature, philosophy, and the arts through our comprehensive humanities curriculum.' },
  { name: 'Business & Entrepreneurship', description: 'Develop business acumen and entrepreneurial skills through real-world projects and internships.' },
  { name: 'Global Languages', description: 'Master multiple languages and cultures with our immersive language programs and exchange opportunities.' },
]

export default function AcademicPrograms() {
  const [selectedProgram, setSelectedProgram] = useState(programs[0])

  return (
    <section id="programs" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-12 text-center font-serif">امتيازات الثانوية</h2>
        <div className="flex flex-wrap -mx-4">
          <div className="w-full md:w-1/3 px-4 mb-8 md:mb-0">
            <ul className="space-y-4">
              {programs.map((program) => (
                <li key={program.name}>
                  <button
                    onClick={() => setSelectedProgram(program)}
                    className={`w-full text-left p-4 rounded-lg transition-colors ${
                      selectedProgram.name === program.name
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-100 hover:bg-gray-200'
                    }`}
                  >
                    {program.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="w-full md:w-2/3 px-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedProgram.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-gray-100 rounded-lg p-8"
              >
                <h3 className="text-2xl font-bold mb-4">{selectedProgram.name}</h3>
                <p className="text-lg">{selectedProgram.description}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
