"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
export default function ImageProjectSlider({ images, title, description }: {
  images: string[];
  title: string;
  description: string;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Image slider stat
  const [currentImg, setCurrentImg] = useState(0);
  const totalImages = images.length;

  // Auto-slide every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImg((prev) => (prev === totalImages - 1 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(timer);
  }, [totalImages]);

  const goPrev = () => setCurrentImg((prev) => (prev === 0 ? totalImages - 1 : prev - 1));
  const goNext = () => setCurrentImg((prev) => (prev === totalImages - 1 ? 0 : prev + 1));


  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
      {/* Image Slider - Right Side on Desktop */}
      <div className="order-2 md:order-1">
        <h2 className="text-lg sm:text-xl font-semibold mb-2">About the Project</h2>
        <p className="text-gray-700 text-sm sm:text-base">{description}</p>
      </div>
      <div className="order-1 md:order-2">
        <div className="relative w-full h-40 sm:h-64 md:h-80 lg:h-[20rem] rounded overflow-hidden shadow-md flex items-center justify-center">
          <button
            onClick={goPrev}
            className="absolute left-2 sm:left-4 z-10 bg-white/80 hover:bg-white rounded-full p-2 sm:p-3 shadow transition flex items-center justify-center"
            aria-label="Previous Image"
          >
            <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
          </button>
          <Image
            src={images[currentImg]}
            alt={title}
            fill
            className="object-cover object-center rounded"
            sizes="100vw"
            priority
          />
          <button
            onClick={goNext}
            className="absolute right-2 sm:right-4 z-10 bg-white/80 hover:bg-white rounded-full p-2 sm:p-3 shadow transition flex items-center justify-center"
            aria-label="Next Image"
          >
            <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
          </button>
          {/* Image counter */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black/40 text-white px-3 py-1 rounded text-xs sm:text-sm">
            {currentImg + 1} / {totalImages}
          </div>
        </div>
      </div>
    </section>

  )

}