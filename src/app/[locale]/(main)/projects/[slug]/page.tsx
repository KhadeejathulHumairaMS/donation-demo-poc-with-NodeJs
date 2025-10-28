"use client";

import { motion } from "framer-motion";
import { ProjectProps } from "@/lib/propsProject";
import { projects } from "@/lib/projectDeatils";
import FAQClientPage from "@/components/Faq/FaqPage";
import ImageProjectSlider from "@/components/Project/details/ImageProjectSlider";
import Link from "next/link";

const fadeUpVariant = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function ProjectDetailsPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const project: ProjectProps | undefined = projects.find(p => p.slug === slug);
  const percentage = project
    ? Math.min((project.raised / project.goal) * 100, 100)
    : 0;

  return (
    <main className="w-full mx-auto lg:px-10 px-2 sm:px-4 pt-10 space-y-8 sm:space-y-10 bg-gradient-to-br from-[#f4f4fc] to-[#e6e6f5] relative overflow-hidden">

      {/* Animated Background Elements */}
      <motion.div
        className="absolute top-20 left-10 w-24 h-24 bg-blue-300/20 rounded-full blur-2xl"
        animate={{
          x: [0, 50, 0],
          y: [0, -30, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-40 right-20 w-32 h-32 bg-purple-300/15 rounded-full blur-3xl"
        animate={{
          x: [0, -40, 0],
          y: [0, 20, 0],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3
        }}
      />
      <motion.div
        className="absolute top-1/3 right-1/4 w-16 h-16 bg-green-300/25 rounded-full blur-xl"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />

      {/* Hero Banner */}
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ 
          opacity: 1, 
          scale: 1,
          transition: { 
            duration: 0.8,
            type: "spring",
            damping: 20,
            stiffness: 100
          }
        }}
        viewport={{ once: false, amount: 0.2 }}
      >
        {/* Impact Badge */}
        <motion.div
          className="inline-flex items-center bg-gradient-to-r from-blue-500/10 to-green-500/10 backdrop-blur-sm border border-blue-200/30 rounded-full px-4 py-2 mb-4"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ 
            opacity: 1, 
            y: 0,
            transition: { duration: 0.6, delay: 0.2 }
          }}
          whileHover={{ 
            scale: 1.05,
            backgroundColor: "rgba(59, 130, 246, 0.1)",
            transition: { duration: 0.2 }
          }}
          viewport={{ once: false, amount: 0.2 }}
        >
          <motion.span
            className="text-2xl mr-2"
            animate={{
              rotate: [0, 10, -10, 0],
              transition: { duration: 3, repeat: Infinity }
            }}
          >
            💧
          </motion.span>
          <span className="text-sm font-medium text-blue-700">Making a Difference Together</span>
        </motion.div>

        <motion.p
          className="text-gray-600 text-base max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ 
            opacity: 1, 
            y: 0,
            transition: { duration: 0.6, delay: 0.4 }
          }}
          viewport={{ once: false, amount: 0.2 }}
        >
          Every drop counts in transforming lives. Join us in bringing clean, safe water to communities 
          that need it most and witness the incredible impact of collective compassion.
        </motion.p>
      </motion.div>

      {/* Enhanced Title */}
      <motion.div
        className="text-center relative"
        variants={fadeUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
      >
        {/* Title Glow Background */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-green-500/5 rounded-3xl blur-2xl"
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ 
            opacity: 1, 
            scale: 1.5,
            transition: { duration: 1.2, delay: 0.3 }
          }}
          viewport={{ once: false, amount: 0.2 }}
        />
        
        <motion.h1
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-primary relative z-10"
          initial={{ opacity: 0, y: 30, letterSpacing: "0.1em" }}
          whileInView={{ 
            opacity: 1, 
            y: 0, 
            letterSpacing: "0.02em",
            transition: { 
              duration: 0.8,
              ease: [0.25, 0.46, 0.45, 0.94]
            }
          }}
          whileHover={{
            scale: 1.02,
            textShadow: "0 0 30px rgba(59, 130, 246, 0.3)",
            transition: { duration: 0.3 }
          }}
          viewport={{ once: false, amount: 0.2 }}
        >
          {project?.title ?? ""}
        </motion.h1>

        {/* Decorative Line */}
        <motion.div
          className="flex justify-center mt-4"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ 
            opacity: 1, 
            scale: 1,
            transition: { duration: 0.6, delay: 0.5 }
          }}
          viewport={{ once: false, amount: 0.2 }}
        >
          <motion.div 
            className="h-1 w-20 bg-gradient-to-r from-blue-500 via-purple-500 to-green-500 rounded-full"
            initial={{ scaleX: 0 }}
            whileInView={{ 
              scaleX: 1,
              transition: { duration: 0.8, delay: 0.7 }
            }}
            viewport={{ once: false, amount: 0.2 }}
          />
        </motion.div>
      </motion.div>

      {/* Enhanced Slider */}
      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
        className="relative"
      >
        {/* Slider Glow */}
        <motion.div
          className="absolute -inset-4 bg-gradient-to-r from-blue-500/10 via-transparent to-green-500/10 rounded-2xl blur-xl"
          initial={{ opacity: 0 }}
          whileInView={{ 
            opacity: 1,
            transition: { duration: 1, delay: 0.3 }
          }}
          viewport={{ once: false, amount: 0.2 }}
        />
        
        <motion.div
          className="relative z-10"
          whileHover={{ 
            scale: 1.01,
            transition: { duration: 0.3 }
          }}
        >
          <ImageProjectSlider
            images={project?.images ?? []}
            title={project?.title ?? ""}
            description={project?.description ?? ""}
          />
        </motion.div>
      </motion.div>

      {/* Impact Statistics */}
      <motion.div
        className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mb-8"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ 
          opacity: 1, 
          y: 0,
          transition: { duration: 0.6, delay: 0.2 }
        }}
        viewport={{ once: false, amount: 0.2 }}
      >
        {[
          { icon: "🌍", label: "Global Reach", value: "50+ Countries" },
          { icon: "👥", label: "Lives Changed", value: "100K+" },
          { icon: "💧", label: "Liters Provided", value: "1M+" },
          { icon: "🏗️", label: "Projects Active", value: "200+" }
        ].map((stat, index) => (
          <motion.div
            key={index}
            className="text-center p-3 bg-white/50 backdrop-blur-sm rounded-lg border border-white/20"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ 
              opacity: 1, 
              scale: 1,
              transition: { 
                duration: 0.5, 
                delay: 0.4 + (index * 0.1),
                type: "spring",
                damping: 15
              }
            }}
            whileHover={{ 
              scale: 1.05,
              y: -3,
              backgroundColor: "rgba(255, 255, 255, 0.8)",
              transition: { duration: 0.2 }
            }}
            viewport={{ once: false, amount: 0.2 }}
          >
            <motion.div 
              className="text-xl mb-1"
              animate={{
                scale: [1, 1.1, 1],
                transition: {
                  duration: 2.5,
                  repeat: Infinity,
                  delay: index * 0.3
                }
              }}
            >
              {stat.icon}
            </motion.div>
            <div className="text-xs font-semibold text-primary">{stat.value}</div>
            <div className="text-xs text-gray-600">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Enhanced Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.section
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          className="bg-gradient-to-br from-gray-50 to-gray-100 p-4 sm:p-6 rounded-lg shadow-md flex flex-col justify-center relative overflow-hidden group"
          whileHover={{ 
            scale: 1.02,
            y: -2,
            transition: { duration: 0.3 }
          }}
        >
          {/* Card Background Effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-transparent"
            initial={{ x: "-100%" }}
            whileHover={{ 
              x: "100%",
              transition: { duration: 0.8 }
            }}
          />
          
          {/* Icon */}
          <motion.div
            className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mb-4"
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ 
              scale: 1, 
              rotate: 0,
              transition: { 
                duration: 0.6,
                type: "spring",
                damping: 15,
                delay: 0.2
              }
            }}
            whileHover={{ 
              scale: 1.1,
              rotate: 5,
              transition: { duration: 0.2 }
            }}
            viewport={{ once: false, amount: 0.2 }}
          >
            <span className="text-white text-xl">❤️</span>
          </motion.div>
          
          <motion.h2 
            className="text-lg sm:text-xl font-semibold mb-3 text-primary relative z-10"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ 
              opacity: 1, 
              x: 0,
              transition: { duration: 0.6, delay: 0.3 }
            }}
            viewport={{ once: false, amount: 0.2 }}
          >
            How This Helps People
          </motion.h2>
          <motion.p 
            className="text-gray-700 text-sm sm:text-base relative z-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ 
              opacity: 1, 
              y: 0,
              transition: { duration: 0.6, delay: 0.5 }
            }}
            viewport={{ once: false, amount: 0.2 }}
          >
            {project?.howItHelps}
          </motion.p>
        </motion.section>

        <motion.section
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          className="bg-gradient-to-br from-white to-gray-50 p-4 sm:p-6 rounded-lg shadow-md flex flex-col justify-center relative overflow-hidden group"
          whileHover={{ 
            scale: 1.02,
            y: -2,
            transition: { duration: 0.3 }
          }}
        >
          {/* Card Background Effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-green-500/5 to-transparent"
            initial={{ x: "-100%" }}
            whileHover={{ 
              x: "100%",
              transition: { duration: 0.8 }
            }}
          />
          
          {/* Progress Icon */}
          <motion.div
            className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mb-4"
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ 
              scale: 1, 
              rotate: 0,
              transition: { 
                duration: 0.6,
                type: "spring",
                damping: 15,
                delay: 0.2
              }
            }}
            whileHover={{ 
              scale: 1.1,
              rotate: 5,
              transition: { duration: 0.2 }
            }}
            viewport={{ once: false, amount: 0.2 }}
          >
            <span className="text-white text-xl">🎯</span>
          </motion.div>
          
          <motion.h3 
            className="text-base sm:text-lg font-medium mb-1 relative z-10"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ 
              opacity: 1, 
              x: 0,
              transition: { duration: 0.6, delay: 0.3 }
            }}
            viewport={{ once: false, amount: 0.2 }}
          >
            Funds Raised
          </motion.h3>
          <motion.p 
            className="text-xs sm:text-sm text-gray-600 mb-2 relative z-10"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ 
              opacity: 1, 
              y: 0,
              transition: { duration: 0.6, delay: 0.4 }
            }}
            viewport={{ once: false, amount: 0.2 }}
          >
            ₹{project?.raised.toLocaleString()} / ₹{project?.goal.toLocaleString()}
          </motion.p>
          
          {/* Enhanced Progress Bar */}
          <motion.div 
            className="w-full h-3 bg-gray-200 rounded-full mb-3 overflow-hidden relative z-10"
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ 
              opacity: 1, 
              scaleX: 1,
              transition: { duration: 0.6, delay: 0.5 }
            }}
            viewport={{ once: false, amount: 0.2 }}
          >
            <motion.div
              className="h-full bg-gradient-to-r from-green-500 to-green-600 rounded-full relative"
              initial={{ width: "0%" }}
              whileInView={{ 
                width: `${percentage}%`,
                transition: { duration: 1.5, delay: 0.7, ease: "easeOut" }
              }}
              viewport={{ once: false, amount: 0.2 }}
            >
              {/* Progress Bar Shimmer */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                animate={{
                  x: ["-100%", "100%"],
                  transition: {
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear",
                    delay: 1.5
                  }
                }}
              />
            </motion.div>
          </motion.div>
          
          {/* Enhanced Donate Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ 
              opacity: 1, 
              y: 0,
              transition: { duration: 0.6, delay: 0.8 }
            }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            viewport={{ once: false, amount: 0.2 }}
            className="relative z-10"
          >
            <Link
              href={`/donation?project=${slug}`}
              className="w-full text-center bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-2 rounded hover:-translate-y-0.5 transition-all duration-300 text-xs sm:text-sm font-medium shadow-lg hover:shadow-xl relative  overflow-hidden group"
            >
              {/* Button Shimmer */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                initial={{ x: "-100%" }}
                whileHover={{ 
                  x: "100%",
                  transition: { duration: 0.6 }
                }}
              />
              <span className="relative p-3">💝 Donate Now </span>
            </Link>
          </motion.div>
        </motion.section>
      </div>

      {/* Call to Action Banner */}
      <motion.div
        className="bg-gradient-to-r from-blue-50 via-purple-50 to-green-50 border border-blue-100 rounded-xl p-6 text-center"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ 
          opacity: 1, 
          scale: 1,
          transition: { duration: 0.6, delay: 0.2 }
        }}
        whileHover={{ 
          scale: 1.01,
          transition: { duration: 0.3 }
        }}
        viewport={{ once: false, amount: 0.2 }}
      >
        <motion.div
          className="flex justify-center mb-4"
          animate={{
            y: [0, -5, 0],
            transition: { duration: 3, repeat: Infinity }
          }}
        >
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <span className="text-2xl text-white">🤝</span>
          </div>
        </motion.div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">Ready to Change Lives?</h3>
        <p className="text-gray-600 max-w-md mx-auto">
          Your contribution, no matter the size, creates ripples of positive change. 
          Join thousands of compassionate donors making a difference today.
        </p>
      </motion.div>

      {/* Enhanced FAQ */}
      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
        className="relative"
      >
        {/* FAQ Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ 
            opacity: 1, 
            y: 0,
            transition: { duration: 0.6 }
          }}
          viewport={{ once: false, amount: 0.2 }}
        >
          <div className="inline-flex items-center bg-gradient-to-r from-purple-100 to-blue-100 rounded-full px-4 py-2 mb-4">
            <span className="text-2xl mr-2">❓</span>
            <span className="text-sm font-medium text-purple-700">Got Questions?</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Frequently Asked Questions</h2>
          <p className="text-gray-600 mt-2">Find answers to common questions about this project</p>
        </motion.div>
        
        {/* FAQ Glow */}
        <motion.div
          className="absolute -inset-4 bg-gradient-to-r from-purple-500/5 via-transparent to-blue-500/5 rounded-2xl blur-xl"
          initial={{ opacity: 0 }}
          whileInView={{ 
            opacity: 1,
            transition: { duration: 1, delay: 0.3 }
          }}
          viewport={{ once: false, amount: 0.2 }}
        />
        
        <div className="relative z-10">
          <FAQClientPage faqs={project?.faqs ?? []} />
        </div>
      </motion.div>

      {/* Floating Particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 bg-blue-400/40 rounded-full"
          style={{
            left: `${15 + i * 10}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3
          }}
        />
      ))}
    </main>
  );
}
