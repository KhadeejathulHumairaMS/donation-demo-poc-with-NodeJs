"use client";
import Image from "next/image";
import Link from "next/link";
import ProjectCard from "./Project/Card";
import { projects } from "@/lib/projectDeatils";
import { ProjectProps } from "@/lib/propsProject";
import { motion } from "framer-motion";

export default function Projects() {
  const slicedProjects: ProjectProps[] = projects.slice(0, 4); // Display only first 4 projects

  return (
  <motion.section
      initial={{ opacity: 0, y: 50 }} // hidden & slightly pushed down
      whileInView={{ opacity: 1, y: 0 }} // fade in & slide up
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.2 }} // triggers when 20% visible, both up & down
      className="px-4 py-12 bg-gradient-to-br from-[#f4f4fc] to-[#e6e6f5] relative overflow-hidden"
    >
      {/* Animated Background Elements */}
      <motion.div
        className="absolute top-10 left-10 w-20 h-20 bg-blue-200/30 rounded-full blur-xl"
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-32 h-32 bg-purple-200/20 rounded-full blur-2xl"
        animate={{
          x: [0, -25, 0],
          y: [0, 15, 0],
          scale: [1, 0.8, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />
      <motion.div
        className="absolute top-1/2 left-1/4 w-16 h-16 bg-green-200/25 rounded-full blur-lg"
        animate={{
          rotate: [0, 360],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Enhanced Title with Multiple Animation Layers */}
      <motion.div
        className="text-center mb-10 relative"
        initial={{ opacity: 0, scale: 0.8, rotateX: -15 }}
        whileInView={{ 
          opacity: 1, 
          scale: 1, 
          rotateX: 0,
          transition: {
            duration: 0.8,
            type: "spring",
            damping: 20,
            stiffness: 100
          }
        }}
        viewport={{ once: false, amount: 0.2 }}
      >
        {/* Glowing Background Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-green-500/10 rounded-3xl blur-xl"
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ 
            opacity: 1, 
            scale: 1.5,
            transition: { duration: 1, delay: 0.3 }
          }}
          viewport={{ once: false, amount: 0.2 }}
        />
        
        {/* Main Title */}
        <motion.h2 
          className="text-2xl sm:text-3xl font-semibold text-primary relative z-10"
          initial={{ opacity: 0, y: 20, letterSpacing: "0.2em" }}
          whileInView={{ 
            opacity: 1, 
            y: 0, 
            letterSpacing: "0.05em",
            transition: { 
              duration: 0.8, 
              delay: 0.2,
              ease: [0.25, 0.46, 0.45, 0.94]
            }
          }}
          whileHover={{
            scale: 1.02,
            textShadow: "0 0 20px rgba(99, 102, 241, 0.3)",
            transition: { duration: 0.2 }
          }}
          viewport={{ once: false, amount: 0.2 }}
        >
          <motion.span
            className="inline-block"
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{
              background: "linear-gradient(45deg, #3b82f6, #8b5cf6, #10b981, #3b82f6)",
              backgroundSize: "200% 200%",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent"
            }}
          >
            Donation Projects
          </motion.span>
        </motion.h2>

        {/* Decorative Elements */}
        <motion.div
          className="flex justify-center mt-4 space-x-2"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ 
            opacity: 1, 
            scale: 1,
            transition: { duration: 0.6, delay: 0.5 }
          }}
          viewport={{ once: false, amount: 0.2 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 bg-gradient-to-r from-blue-500 to-green-500 rounded-full"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeInOut"
              }}
            />
          ))}
        </motion.div>
      </motion.div>

      {/* Subtitle with TypeWriter Effect */}
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0 }}
        whileInView={{ 
          opacity: 1,
          transition: { duration: 0.6, delay: 0.4 }
        }}
        viewport={{ once: false, amount: 0.2 }}
      >
        <motion.p
          className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ 
            opacity: 1, 
            y: 0,
            transition: { duration: 0.6, delay: 0.6 }
          }}
          viewport={{ once: false, amount: 0.2 }}
        >
          Explore our carefully curated selection of impactful water projects. Each initiative represents hope, 
          transformation, and the collective power to bring clean water to communities worldwide.
        </motion.p>
        
        {/* Animated Divider */}
        <motion.div 
          className="w-16 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto mt-4"
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ 
            scaleX: 1, 
            opacity: 1,
            transition: { duration: 0.8, delay: 0.8 }
          }}
          viewport={{ once: false, amount: 0.2 }}
        />
      </motion.div>

      {/* Enhanced ProjectCard Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ 
          opacity: 1, 
          scale: 1,
          transition: { 
            duration: 0.7, 
            delay: 0.3,
            ease: [0.25, 0.46, 0.45, 0.94]
          }
        }}
        viewport={{ once: false, amount: 0.1 }}
        className="relative"
      >
        {/* Subtle glow around projects */}
        <motion.div
          className="absolute inset-0  bg-gradient-to-r from-blue-500/5 via-transparent to-green-500/5 rounded-2xl "
          initial={{ opacity: 0 }}
          whileInView={{ 
            opacity: 1,
            transition: { duration: 1, delay: 0.5 }
          }}
          viewport={{ once: false, amount: 0.1 }}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          <ProjectCard projects={slicedProjects} />
        </div>
        
      </motion.div>

      {/* Enhanced Statistics/Impact Banner */}
      <motion.div
        className="flex justify-center items-center space-x-8 my-8"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ 
          opacity: 1, 
          y: 0,
          transition: { duration: 0.6, delay: 0.4 }
        }}
        viewport={{ once: false, amount: 0.2 }}
      >
        {[
          { icon: "💧", label: "Active Projects", value: `${slicedProjects.length}+` },
          { icon: "🌍", label: "Communities", value: "50+" },
          { icon: "❤️", label: "Donors", value: "1K+" }
        ].map((stat, index) => (
          <motion.div
            key={index}
            className="text-center hidden sm:block"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ 
              opacity: 1, 
              scale: 1,
              transition: { 
                duration: 0.5, 
                delay: 0.6 + (index * 0.1),
                type: "spring",
                damping: 15
              }
            }}
            whileHover={{ 
              scale: 1.05,
              y: -2,
              transition: { duration: 0.2 }
            }}
            viewport={{ once: false, amount: 0.2 }}
          >
            <motion.div 
              className="text-2xl mb-1"
              animate={{
                rotate: [0, 10, -10, 0],
                transition: {
                  duration: 4,
                  repeat: Infinity,
                  delay: index * 0.5
                }
              }}
            >
              {stat.icon}
            </motion.div>
            <div className="text-xs text-gray-600">{stat.label}</div>
            <div className="text-sm font-semibold text-primary">{stat.value}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Enhanced Enroll Button */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        viewport={{ once: false, amount: 0.2 }}
        className="text-center mt-10 relative"
      >
        {/* Button Glow Effect */}
        <motion.div
          className="absolute inset-0 flex justify-center items-center"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ 
            opacity: 1, 
            scale: 1,
            transition: { duration: 0.6, delay: 0.4 }
          }}
          viewport={{ once: false, amount: 0.2 }}
        >
          <div className="w-48 h-12 bg-green-400/20 rounded-full blur-xl" />
        </motion.div>

        <motion.div
          whileHover={{ 
            scale: 1.05,
            y: -2,
            transition: { 
              duration: 0.2,
              type: "spring",
              stiffness: 400,
              damping: 10
            }
          }}
          whileTap={{ 
            scale: 0.98,
            transition: { duration: 0.1 }
          }}
          className="relative z-10"
        >
                <Link
            href={"/projects"}
            className="inline-flex items-center justify-center bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white text-base sm:text-lg px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
          >
            {/* Enhanced Shimmer Effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12"
              initial={{ x: "-120%" }}
              whileHover={{ 
                x: "120%",
                transition: { duration: 0.8, ease: "easeInOut" }
              }}
            />
            
            {/* Background Pulse */}
            <motion.div
              className="absolute inset-0 bg-white/10 rounded-lg"
              initial={{ scale: 0, opacity: 0 }}
              whileHover={{ 
                scale: 1,
                opacity: 1,
                transition: { duration: 0.3 }
              }}
            />
            
            {/* Button Content */}
            <span className="relative flex items-center justify-center font-medium">
              <motion.span
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                Explore All Projects
              </motion.span>
              <motion.svg 
                className="w-5 h-5 ml-3" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                initial={{ x: 0 }}
                whileHover={{ x: 5 }}
                animate={{
                  x: [0, 3, 0],
                  transition: {
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }
                }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </motion.svg>
            </span>
          </Link>
        </motion.div>

        {/* Call-to-Action Enhancer */}
        <motion.p
          className="text-xs text-gray-500 mt-3"
          initial={{ opacity: 0 }}
          whileInView={{ 
            opacity: 1,
            transition: { duration: 0.5, delay: 0.6 }
          }}
          viewport={{ once: false, amount: 0.2 }}
        >
          Discover how your contribution can make a lasting impact
        </motion.p>
      </motion.div>

      {/* Floating Action Particles */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-blue-400 rounded-full opacity-30"
          style={{
            left: `${20 + i * 15}%`,
            top: `${30 + i * 10}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.8, 0.3],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 3 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.5
          }}
        />
      ))}
    </motion.section>
  );
}
