'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { useLocale } from 'next-intl'

const images = ['/slide1.jpg', '/slide2.jpg', '/slide3.jpg']
const context = [
  {
    title: "Empowering Water-Driven Change",
    description: "Join hands with non-profits to create clean water access and sustainable impact.",
    ar_title: "تمكين التغيير من خلال المياه",
    ar_description: "انضم إلى المنظمات غير الربحية لخلق وصول إلى المياه النظيفة وتحقيق تأثير مستدام."
  },
  {
    title: "Transforming Lives Through Clean Water",
    description: "Support projects that bring clean water to communities in need.",
    ar_title: "تغيير الحياة عبر المياه النظيفة",
    ar_description: "ادعم المشاريع التي توفر المياه النظيفة للمجتمعات المحتاجة."
  },
  {
    title: "Building a Sustainable Future",
    description: "Contribute to initiatives that ensure long-term water sustainability.",
    ar_title: "بناء مستقبل مستدام",
    ar_description: "ساهم في المبادرات التي تضمن استدامة المياه على المدى الطويل."
  }
]

export default function ImageSlider() {
  const [index, setIndex] = useState(0)
  const selected_lang = useLocale()

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="w-full max-w-screen-2xl mx-auto">
      <div className="relative w-full h-64 sm:h-72 md:h-80 lg:h-96 xl:h-[30rem] overflow-hidden">
        
        {/* Animated Images */}
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <Image
              src={images[index]}
              alt={`Slide ${index}`}
              fill
              sizes="100vw"
              priority
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Blue Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-blue-600 to-transparent opacity-60 pointer-events-none"></div>

        {/* Overlay Content */}
        <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-center text-white px-4">
          
          {/* Sliding Text */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`text-${index}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {selected_lang === 'ar' ? (
                <>
                  <h2 className="text-lg sm:text-2xl md:text-3xl font-bold">
                    {context[index].ar_title}
                  </h2>
                  <p className="text-xs sm:text-sm md:text-base mt-2 max-w-md">
                    {context[index].ar_description}
                  </p>
                </>
              ) : (
                <>
                  <h2 className="text-lg sm:text-2xl md:text-3xl font-bold">
                    {context[index].title}
                  </h2>
                  <p className="text-xs sm:text-sm md:text-base mt-2 max-w-md">
                    {context[index].description}
                  </p>
                </>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Static Button (stays still) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="absolute md:bottom-18 bottom-6"
          >
            <Link
              href="/projects"
              className="px-4 py-2 sm:px-6 sm:py-3 bg-green-700 hover:bg-green-500 text-white font-semibold rounded-lg shadow-lg text-sm sm:text-base md:text-lg transition"
            >
              {selected_lang === 'ar' ? 'تبرع للمشاريع' : 'Donate For Projects'}
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
