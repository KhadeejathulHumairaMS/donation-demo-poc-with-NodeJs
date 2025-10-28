"use client";

import ProjectCard from "@/components/Project/Card";
import { projects } from "@/lib/projectDeatils";
import { motion } from "framer-motion";

export default function AllProjectsPage() {
  return (
   <main className="px-4 py-12 lg:px-10 bg-gradient-to-br from-[#f4f4fc] via-[#fafaff] to-[#e6e6f5] min-h-screen relative overflow-hidden">
      {/* Floating Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-blue-100/30 rounded-full blur-xl"
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-40 right-20 w-24 h-24 bg-purple-100/20 rounded-full blur-lg"
          animate={{
            x: [0, -25, 0],
            y: [0, 15, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
        <motion.div
          className="absolute bottom-40 left-1/4 w-20 h-20 bg-cyan-100/25 rounded-full blur-lg"
          animate={{
            x: [0, 20, 0],
            y: [0, -10, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4
          }}
        />
      </div>

      {/* Heading Section */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-8 relative"
      >
        <motion.h2 
          className="text-3xl sm:text-4xl font-extrabold text-primary relative inline-block"
          whileHover={{ 
            scale: 1.05,
            transition: { type: "spring", stiffness: 300 }
          }}
        >
          All Projects
          <motion.div
            className="absolute -inset-1 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-lg blur-sm -z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
          />
        </motion.h2>
        <motion.span 
          className="block w-20 sm:w-24 h-1 bg-gradient-to-r from-[#03045E] via-[#0077B6] to-[#00B4D8] mx-auto mt-2 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: "auto" }}
          transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
        />
        
        {/* Sparkle Effect */}
        <motion.div
          className="absolute -top-2 -right-2 text-yellow-400 text-sm"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          ✨
        </motion.div>
      </motion.div>

      {/* Description Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="text-center max-w-3xl mx-auto mb-12 relative"
      >
        <motion.p
          className="text-gray-600 text-lg leading-relaxed mb-4"
          initial={{ y: 20 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          Discover extraordinary projects that are <motion.span 
            className="font-semibold text-blue-700 relative"
            whileHover={{ scale: 1.05 }}
          >
            transforming lives
          </motion.span> and building stronger communities across the globe. 
          Every contribution, no matter the size, creates ripples of positive change.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="flex items-center justify-center gap-6 text-sm text-gray-500"
        >
          <motion.div 
            className="flex items-center gap-2"
            whileHover={{ y: -2, transition: { type: "spring", stiffness: 300 } }}
          >
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span>Lives Impacted Daily</span>
          </motion.div>
          <motion.div 
            className="flex items-center gap-2"
            whileHover={{ y: -2, transition: { type: "spring", stiffness: 300 } }}
          >
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
            <span>Global Reach</span>
          </motion.div>
          <motion.div 
            className="flex items-center gap-2"
            whileHover={{ y: -2, transition: { type: "spring", stiffness: 300 } }}
          >
            <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
            <span>Verified Impact</span>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Call to Action Banner */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="text-center mb-12"
      >
        <motion.div
          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-full border border-blue-100/50 shadow-sm"
          whileHover={{ 
            scale: 1.02,
            boxShadow: "0 8px 25px rgba(59, 130, 246, 0.15)",
            transition: { type: "spring", stiffness: 300 }
          }}
        >
          <motion.span 
            className="text-2xl"
            animate={{ 
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              repeatDelay: 3
            }}
          >
            💫
          </motion.span>
          <span className="text-gray-700 font-medium">
            Your generosity can change everything
          </span>
          <motion.span 
            className="text-red-500 text-lg"
            animate={{ 
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              duration: 1.5,
              repeat: Infinity,
              repeatDelay: 2
            }}
          >
            ❤️
          </motion.span>
        </motion.div>
      </motion.div>

      {/* Projects Grid */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { 
              staggerChildren: 0.15,
              delayChildren: 0.3
            },
          },
        }}
        className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 w-full max-w-7xl mx-auto relative"
      >
        {projects.map((project, i) => (
          <motion.div
            key={i}
            variants={{
              hidden: { 
                opacity: 0, 
                y: 40,
                scale: 0.9
              },
              visible: { 
                opacity: 1, 
                y: 0,
                scale: 1
              },
            }}
            transition={{ 
              duration: 0.6,
              ease: "easeOut"
            }}
            whileHover={{
              y: -8,
              transition: { 
                type: "spring", 
                stiffness: 300, 
                damping: 20 
              }
            }}
            className="group"
          >
            <div className="relative">
              {/* Glow Effect on Hover */}
              <motion.div
                className="absolute -inset-1 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-cyan-600/20 rounded-lg blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              />
              
              {/* Floating Badge */}
              {i < projects.length && (
                <motion.div
                  className="absolute -top-2 -right-2 z-10 bg-gradient-to-r from-orange-400 to-red-500 text-white text-xs px-2 py-1 rounded-full font-semibold shadow-lg"
                  initial={{ scale: 0, rotate: -10 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ 
                    delay: 1.5 + (i * 0.2), 
                    type: "spring", 
                    stiffness: 500 
                  }}
                  whileHover={{ scale: 1.1 }}
                >
                  🔥 Featured
                </motion.div>
              )}
              
              <div className="relative">
                <ProjectCard projects={[project]} />
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Bottom Encouragement Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="text-center mt-16 pt-8 border-t border-gray-200/50"
      >
        <motion.p
          className="text-gray-600 mb-4 text-lg"
          initial={{ y: 20 }}
          animate={{ y: 0 }}
          transition={{ delay: 2.2, duration: 0.6 }}
        >
          Together, we can create extraordinary change
        </motion.p>
        
        <motion.div
          className="flex justify-center items-center gap-3 flex-wrap"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1, delayChildren: 2.4 }
            }
          }}
          initial="hidden"
          animate="visible"
        >
          {['🌟', '💝', '🌍', '✨', '🤝'].map((emoji, index) => (
            <motion.span
              key={index}
              className="text-2xl"
              variants={{
                hidden: { opacity: 0, scale: 0 },
                visible: { opacity: 1, scale: 1 }
              }}
              animate={{
                y: [0, -5, 0],
              }}
              transition={{
                y: {
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.2,
                  ease: "easeInOut"
                }
              }}
              whileHover={{ 
                scale: 1.3,
                rotate: 15,
                transition: { type: "spring", stiffness: 300 }
              }}
            >
              {emoji}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>
    </main>
  );
}

