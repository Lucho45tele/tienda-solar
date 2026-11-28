import Hero from '../components/home/Hero'
import About from '../components/home/About'
import FeaturedProducts from '../components/home/FeaturedProducts'

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <FeaturedProducts />
      {/* Próximas secciones: Benefits, HowItWorks, CTA final */}
    </>
  )
}
