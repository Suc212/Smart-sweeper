import Header from "@/components/header"
import Hero from "@/components/hero"
import BenefitsSection from "@/components/benefits-section"
import FeaturesHighlights from "@/components/features-highlights"
import ProductDetails from "@/components/product-details"
import OrderForm from "@/components/order-form"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <BenefitsSection />
      <FeaturesHighlights />
      <ProductDetails />
      <OrderForm />
      <Footer />
    </main>
  )
}
