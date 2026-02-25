'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Book, Users, FlaskRoundIcon as Flask, Dumbbell, Mic2, MapPin, Phone, Mail } from 'lucide-react'

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

export default function SchoolInfo() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <div className="space-y-16 py-16">
      <motion.section 
        id="about" 
        className="container mx-auto px-4"
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={fadeInUp}
        transition={{ duration: 0.5 }}
        ref={ref}
      >
        <h2 className="text-3xl font-bold mb-6 text-center">About Our School</h2>
        <div className="bg-white shadow-lg rounded-lg p-6">
          <p className="text-lg leading-relaxed">
            Ahsan Burfa'a High School is a prestigious institution dedicated to providing quality education and nurturing the leaders of tomorrow. Our school focuses on academic excellence, character development, and extracurricular activities to ensure a well-rounded education for all our students. With a team of experienced educators and state-of-the-art facilities, we strive to create an environment that fosters creativity, critical thinking, and personal growth.
          </p>
        </div>
      </motion.section>

      <section id="facilities" className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-10 text-center">Our Facilities</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: MapPin, title: "School Area", description: "Spacious 5-acre campus with ample space for academic and recreational activities." },
              { icon: Users, title: "Classrooms", description: "30 modern, well-equipped classrooms designed for optimal learning." },
              { icon: Flask, title: "Laboratories", description: "State-of-the-art science and computer labs for hands-on learning." },
              { icon: Book, title: "Library", description: "Extensive library with over 10,000 books and digital resources." },
              { icon: Dumbbell, title: "Sports Facilities", description: "Large sports ground, indoor gymnasium, and various sports facilities." },
              { icon: Mic2, title: "Auditorium", description: "500-seat auditorium for school events and performances." },
            ].map((facility, index) => (
              <motion.div 
                key={index} 
                className="bg-white rounded-lg shadow-md p-6 flex items-start"
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                variants={fadeInUp}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <facility.icon className="w-12 h-12 text-blue-600 mr-4 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">{facility.title}</h3>
                  <p>{facility.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <motion.section 
        id="contact" 
        className="container mx-auto px-4"
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={fadeInUp}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold mb-6 text-center">Contact Us</h2>
        <div className="bg-white shadow-lg rounded-lg p-6">
          <p className="text-lg mb-4">For more information about Ahsan Burfa'a High School, please contact us:</p>
          <ul className="space-y-2">
            <motion.li 
              className="flex items-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Phone className="w-5 h-5 mr-2 text-blue-600" />
              +1 (123) 456-7890
            </motion.li>
            <motion.li 
              className="flex items-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Mail className="w-5 h-5 mr-2 text-blue-600" />
              info@ahsanburfaa.edu
            </motion.li>
            <motion.li 
              className="flex items-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <MapPin className="w-5 h-5 mr-2 text-blue-600" />
              123 Education Street, Cityville, State 12345
            </motion.li>
          </ul>
        </div>
      </motion.section>
    </div>
  )
}
