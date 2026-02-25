"use client"

import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Upload, Trash2, LogOut, Image as ImageIcon } from "lucide-react"
import { useAdmin } from "@/app/contexts/AdminContext"
import Image from "next/image"

export default function AdminDashboard() {
  const { logout, galleryImages, addImage, deleteImage } = useAdmin()
  const [isDragging, setIsDragging] = useState(false)
  const [uploadStatus, setUploadStatus] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (file: File) => {
    if (!file.type.startsWith("image/")) {
      setUploadStatus("الرجاء اختيار ملف صورة")
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setUploadStatus("حجم الصورة يجب أن يكون أقل من 5MB")
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      const imageData = e.target?.result as string
      const success = addImage(imageData)
      if (success) {
        setUploadStatus("تم تحميل الصورة بنجاح")
        setTimeout(() => setUploadStatus(""), 3000)
      } else {
        setUploadStatus("تم الوصول إلى الحد الأقصى من الصور (5 صور)")
      }
    }
    reader.readAsDataURL(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleFileSelect(files[0])
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  return (
    <motion.div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold">لوحة تحكم المسؤول</h2>
            <p className="text-blue-100 mt-1">إدارة معرض الصور</p>
          </div>
          <motion.button
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <LogOut className="w-5 h-5" />
            تسجيل الخروج
          </motion.button>
        </div>

        <div className="p-6">
          {/* Upload Section */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">إضافة صور جديدة</h3>
            <p className="text-gray-600 mb-4">
              عدد الصور الحالية: {galleryImages.length}/5
            </p>

            <motion.div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition ${
                isDragging
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-300 bg-gray-50 hover:bg-gray-100"
              }`}
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="w-12 h-12 mx-auto text-gray-400 mb-3" />
              <p className="text-gray-700 font-medium">اسحب الصور هنا أو انقر للتحديد</p>
              <p className="text-sm text-gray-500 mt-2">الملفات المدعومة: JPG, PNG, GIF (الحد الأقصى 5MB)</p>
            </motion.div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={(e) => {
                if (e.target.files?.[0]) {
                  handleFileSelect(e.target.files[0])
                }
              }}
              className="hidden"
            />

            <AnimatePresence>
              {uploadStatus && (
                <motion.div
                  className={`mt-4 p-4 rounded-lg ${
                    uploadStatus.includes("بنجاح")
                      ? "bg-green-50 text-green-700 border border-green-200"
                      : "bg-red-50 text-red-700 border border-red-200"
                  }`}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  {uploadStatus}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Gallery Section */}
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-4">معرض الصور</h3>

            {galleryImages.length === 0 ? (
              <div className="text-center py-12">
                <ImageIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">لا توجد صور حالياً</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <AnimatePresence>
                  {galleryImages.map((image, index) => (
                    <motion.div
                      key={image.id}
                      className="relative group rounded-lg overflow-hidden bg-gray-100"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <div className="relative w-full h-48">
                        <Image
                          src={image.data}
                          alt="معرض الصور"
                          fill
                          className="object-cover"
                        />
                      </div>

                      <motion.div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all flex items-end justify-center pb-4">
                        <motion.button
                          onClick={() => deleteImage(image.id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Trash2 className="w-4 h-4" />
                          حذف
                        </motion.button>
                      </motion.div>

                      <p className="text-xs text-gray-500 p-2 text-center">
                        {new Date(image.uploadedAt).toLocaleDateString("ar-DZ")}
                      </p>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
