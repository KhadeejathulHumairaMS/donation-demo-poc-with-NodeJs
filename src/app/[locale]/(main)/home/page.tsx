import ImageSlider from '@/components/ImageSlider'
import About from '@/components/About'
import Projects from '@/components/Projects'
import Testimonials from '@/components/Testimonals'
import FAQPage from '@/components/Faq/Faq'
import FadeInWhenVisible from '@/components/animations/FadeInWhenVisible'

export default function HomePage() {
  return (
    <main className="text-gray-800 space-y-20">
      <FadeInWhenVisible>
        <ImageSlider />
      </FadeInWhenVisible>

      <FadeInWhenVisible>
        <About />
      </FadeInWhenVisible>

      <FadeInWhenVisible>
        <Projects />
      </FadeInWhenVisible>

      <FadeInWhenVisible>
        <Testimonials />
      </FadeInWhenVisible>

      <FadeInWhenVisible>
        <FAQPage />
      </FadeInWhenVisible>
    </main>
  )
}
