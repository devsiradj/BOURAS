"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ShieldIcon } from "lucide-react"
import { useAdmin } from "@/app/contexts/AdminContext"
import AdminLogin from "./AdminLogin"
import AdminDashboard from "./AdminDashboard"

export default function AdminToggle() {
  const { isAdminLoggedIn } = useAdmin()
  const [showLoginModal, setShowLoginModal] = useState(false)

  return (
    <>
      <motion.button
        className="fixed bottom-6 right-6 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition z-40"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setShowLoginModal(true)}
        title="لوحة التحكم"
        aria-label="لوحة التحكم"
      >
        <ShieldIcon className="w-6 h-6" />
      </motion.button>

      <AnimatePresence>
        {showLoginModal && !isAdminLoggedIn && (
          <AdminLogin />
        )}
        {isAdminLoggedIn && (
          <AdminDashboard />
        )}
      </AnimatePresence>
    </>
  )
}
