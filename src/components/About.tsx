'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useLocale } from 'next-intl'

const context = {
  title: "About Saqaya",
  description: "Learn about Saqaya, a platform connecting donors with impactful water-related projects.",
  ar_title: "عن ساكيا",
  ar_description: "سقيا هي منصة رقمية تمكّن المنظمات غير الربحية من مشاركة رسالتها وجمع التبرعات بسهولة. من خلال تقديم تجربة آمنة وشفافة وسهلة الاستخدام، تربط سقيا المتبرعين أصحاب القلوب الرحيمة بالمشاريع المائية المؤثرة حول العالم.",
}


export default function About() {
  const selectedLocale = useLocale()
  return (
   <section className="px-4 py-12 max-w-6xl mx-auto" dir={selectedLocale === 'ar' ? 'rtl' : 'ltr'}>
      <div className="flex flex-col md:flex-row items-center gap-8">
        {/* Image Section */}
        <motion.div
          className="w-4/5 sm:w-3/4 md:w-1/2 mx-auto md:mx-0"
          initial={{ opacity: 0, x: -100, scale: 0.8, rotateY: -15 }}
          whileInView={{ 
            opacity: 1, 
            x: 0, 
            scale: 1, 
            rotateY: 0,
            transition: {
              duration: 0.8,
              ease: [0.25, 0.46, 0.45, 0.94]
            }
          }}
          whileHover={{ 
            scale: 1.05,
            rotateY: 5,
            transition: { duration: 0.3, ease: "easeOut" }
          }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <motion.div
            className="relative overflow-hidden rounded-lg shadow-2xl"
            whileHover={{ boxShadow: "0 25px 50px -12px rgba(3, 4, 94, 0.25)" }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-transparent opacity-0"
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
            <Image
              src="/water.png"
              alt="About Saqaya"
              width={600}
              height={400}
              className="rounded-lg w-full h-auto object-cover transform transition-transform duration-500"
            />
          </motion.div>
        </motion.div>

        {/* Text Section */}
        <motion.div
          className="w-full md:w-1/2 text-center md:text-left"
          initial={{ opacity: 0, x: 100, y: 30 }}
          whileInView={{ 
            opacity: 1, 
            x: 0, 
            y: 0,
            transition: {
              duration: 0.8,
              delay: 0.2,
              ease: [0.25, 0.46, 0.45, 0.94]
            }
          }}
          viewport={{ once: false, amount: 0.3 }}
        >
          {
            selectedLocale === 'ar' ? (
              <>
                <motion.h2 
                  className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 text-[#03045E]"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ 
                    opacity: 1, 
                    y: 0,
                    transition: { duration: 0.6, delay: 0.4 }
                  }}
                  whileHover={{ 
                    scale: 1.02,
                    color: "#0077be",
                    transition: { duration: 0.2 }
                  }}
                  viewport={{ once: false, amount: 0.3 }}
                >
                  {context.ar_title}
                </motion.h2>

                <motion.p 
                  className="text-primary text-base sm:text-lg md:text-xl leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ 
                    opacity: 1, 
                    y: 0,
                    transition: { duration: 0.6, delay: 0.6 }
                  }}
                  viewport={{ once: false, amount: 0.3 }}
                >
                  {context.ar_description}
                </motion.p>
              </>) : (
              <>
                <motion.h2 
                  className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 text-[#03045E] relative"
                  initial={{ opacity: 0, y: 30, rotateX: -15 }}
                  whileInView={{ 
                    opacity: 1, 
                    y: 0, 
                    rotateX: 0,
                    transition: { 
                      duration: 0.7, 
                      delay: 0.4,
                      type: "spring",
                      damping: 20,
                      stiffness: 100
                    }
                  }}
                  whileHover={{ 
                    scale: 1.02,
                    color: "#0077be",
                    textShadow: "0 0 20px rgba(0, 119, 190, 0.3)",
                    transition: { duration: 0.2 }
                  }}
                  viewport={{ once: false, amount: 0.3 }}
                >
                  <motion.span
                    className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg blur opacity-0"
                    whileHover={{ opacity: 0.1 }}
                    transition={{ duration: 0.3 }}
                  />
                  <span className="relative">{context.title}</span>
                </motion.h2>

                <motion.p 
                  className="text-primary text-base sm:text-lg md:text-xl leading-relaxed"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ 
                    opacity: 1, 
                    y: 0,
                    transition: { 
                      duration: 0.6, 
                      delay: 0.6,
                      ease: "easeOut"
                    }
                  }}
                  viewport={{ once: false, amount: 0.3 }}
                >
                  <motion.strong
                    whileHover={{ 
                      color: "#03045E",
                      scale: 1.05,
                      transition: { duration: 0.2 }
                    }}
                    className="inline-block"
                  >
                    Saqaya
                  </motion.strong> is a digital platform empowering non-profit organizations to share their missions and receive donations with ease. By offering a secure, transparent, and user-friendly experience, Saqaya connects compassionate donors with impactful water-related projects around the world.
                </motion.p>
              </>)
          }
        </motion.div>
      </div>

      {/* Engaging Content Before Projects */}
      <motion.div
        className="mt-16 pt-12 border-t border-gray-200"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ 
          opacity: 1, 
          y: 0,
          transition: { duration: 0.8, delay: 0.3 }
        }}
        viewport={{ once: false, amount: 0.2 }}
      >
        <div className="text-center mb-12">
          <motion.div
            className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full mb-6"
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ 
              scale: 1, 
              rotate: 0,
              transition: { 
                duration: 0.6,
                type: "spring",
                damping: 15,
                stiffness: 200
              }
            }}
            whileHover={{ 
              scale: 1.1,
              rotate: 5,
              boxShadow: "0 10px 25px rgba(59, 130, 246, 0.4)"
            }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <motion.svg 
              className="w-8 h-8 text-white" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
              animate={{ 
                rotate: [0, 5, -5, 0],
                transition: { 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </motion.svg>
          </motion.div>

          <motion.h3 
            className="text-3xl md:text-4xl font-bold text-[#03045E] mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ 
              opacity: 1, 
              y: 0,
              transition: { duration: 0.6, delay: 0.5 }
            }}
            whileHover={{
              scale: 1.02,
              transition: { duration: 0.2 }
            }}
            viewport={{ once: false, amount: 0.3 }}
          >
            {selectedLocale === 'ar' ? 'مشاريعنا المؤثرة' : 'Our Impactful Projects'}
          </motion.h3>

          <motion.p 
            className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ 
              opacity: 1, 
              y: 0,
              transition: { duration: 0.6, delay: 0.7 }
            }}
            viewport={{ once: false, amount: 0.3 }}
          >
            {selectedLocale === 'ar' 
              ? 'استكشف مجموعة من المشاريع التي تهدف إلى توفير المياه النظيفة والآمنة للمجتمعات المحتاجة حول العالم. كل مشروع يمثل أملاً جديداً وفرصة لتغيير حياة الآلاف.'
              : 'Discover a collection of transformative projects dedicated to providing clean, safe water to communities in need around the world. Each project represents hope, sustainability, and the power of collective action to create lasting change.'
            }
          </motion.p>

          <motion.div 
            className="flex justify-center mt-8"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ 
              opacity: 1, 
              scale: 1,
              transition: { duration: 0.5, delay: 0.9 }
            }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <motion.div 
              className="h-1 w-24 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"
              whileInView={{ 
                scaleX: [0, 1],
                transition: { duration: 0.8, delay: 1 }
              }}
              whileHover={{ 
                scaleX: 1.2,
                height: 6,
                transition: { duration: 0.3 }
              }}
              viewport={{ once: false, amount: 0.3 }}
            />
          </motion.div>
        </div>

        {/* Floating stats or highlights */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ 
            opacity: 1, 
            y: 0,
            transition: { duration: 0.6, delay: 1.1 }
          }}
          viewport={{ once: false, amount: 0.3 }}
        >
          {[
            { 
              icon: "💧", 
              title: selectedLocale === 'ar' ? 'مياه نظيفة' : 'Clean Water',
              subtitle: selectedLocale === 'ar' ? 'للجميع' : 'For Everyone'
            },
            { 
              icon: "🤝", 
              title: selectedLocale === 'ar' ? 'شراكات قوية' : 'Strong Partnerships',
              subtitle: selectedLocale === 'ar' ? 'عالمياً' : 'Globally'
            },
            { 
              icon: "🌍", 
              title: selectedLocale === 'ar' ? 'تأثير مستدام' : 'Sustainable Impact',
              subtitle: selectedLocale === 'ar' ? 'طويل المدى' : 'Long-term'
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              whileInView={{ 
                opacity: 1, 
                y: 0, 
                scale: 1,
                transition: { 
                  duration: 0.5, 
                  delay: 1.3 + (index * 0.1),
                  type: "spring",
                  damping: 20
                }
              }}
              whileHover={{ 
                y: -5,
                scale: 1.03,
                transition: { duration: 0.2 }
              }}
              viewport={{ once: false, amount: 0.3 }}
            >
              <motion.div 
                className="text-4xl mb-3"
                animate={{
                  scale: [1, 1.1, 1],
                  transition: {
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.2
                  }
                }}
              >
                {item.icon}
              </motion.div>
              <h4 className="font-bold text-[#03045E] text-lg">{item.title}</h4>
              <p className="text-gray-600 text-sm">{item.subtitle}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
