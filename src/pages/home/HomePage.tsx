import { Header } from '@widgets/header/Header'
import { Hero } from '@widgets/hero/Hero'
import { ProductSlider } from '@widgets/product-slider/ProductSlider'
import { WorksSlider } from '@widgets/works-slider/WorksSlider'
import { Footer } from '@widgets/footer/Footer'

export function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProductSlider />
        <WorksSlider />
      </main>
      <Footer />
    </>
  )
}
