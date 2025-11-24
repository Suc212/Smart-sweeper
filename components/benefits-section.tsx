"use client"

import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export default function BenefitsSection() {
  return (
    <section id="benefits" className="mx-auto max-w-6xl px-6 py-10">
      <h2 className="mb-12 text-3xl font-bold text-foreground text-center">Why Your Life Will Change</h2>
      <div className="grid gap-12">
        {/* Benefit 1 */}
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <h3 className="mb-4 text-2xl font-bold text-foreground">More Time for What Matters</h3>
            <p className="mb-4 text-lg text-muted-foreground">
              Americans spend an average of 60 hours per year vacuuming. That's 60 hours with family, pursuing hobbies,
              or simply relaxing. Sweep AI gives those hours back to you.
            </p>
            <ul className="space-y-3 mb-6">
              <li className="flex gap-3 items-start">
                <Check className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-foreground">Schedule it and forget it—cleaning happens on your timeline</span>
              </li>
              <li className="flex gap-3 items-start">
                <Check className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-foreground">Perfect for busy professionals and parents</span>
              </li>
            </ul>
            <Button
              onClick={() => document.getElementById("order")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-lg font-semibold"
            >
              Get Yours Now
            </Button>
          </div>
          <img
            src="/images/design-mode/H8b92828173b74b26b773dc11bf3e2102K.jpg_Q75.jpg(1).avif"
            alt="Family relaxing while robot cleans"
            className="w-full rounded-2xl shadow-lg"
          />
        </div>

        {/* Benefit 2 */}
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <img
            src="/images/design-mode/Hfc9e39b99d58450aa2dcafacbaedd297Q.png(1).avif"
            alt="Sweep AI intelligent navigation"
            className="w-full rounded-2xl shadow-lg order-2 lg:order-1"
          />
          <div className="order-1 lg:order-2">
            <h3 className="mb-4 text-2xl font-bold text-foreground">Consistently Clean Floors</h3>
            <p className="mb-4 text-lg text-muted-foreground">
              Forget uneven cleaning and missed spots. Smart sweeper's advanced mapping ensures every corner of your
              home is covered with precision.
            </p>
            <ul className="space-y-3 mb-6">
              <li className="flex gap-3 items-start">
                <Check className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-foreground">360° LiDAR mapping for complete room coverage</span>
              </li>
              <li className="flex gap-3 items-start">
                <Check className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-foreground">Adapts to any floor type—hardwood, tile, or carpet</span>
              </li>
            </ul>
            <Button
              onClick={() => document.getElementById("order")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-lg font-semibold"
            >
              Order Today
            </Button>
          </div>
        </div>

        {/* Benefit 3 */}
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <h3 className="mb-4 text-2xl font-bold text-foreground">Healthier Home for Your Family</h3>
            <p className="mb-4 text-lg text-muted-foreground">
              Dust and allergens accumulate quickly. Regular cleaning with Smart sweeper reduces respiratory irritants
              and keeps your home fresher and healthier.
            </p>
            <ul className="space-y-3 mb-6">
              <li className="flex gap-3 items-start">
                <Check className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-foreground">Great for families with pets and allergies</span>
              </li>
              <li className="flex gap-3 items-start">
                <Check className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-foreground">Ultra-quiet operation—no disruptions</span>
              </li>
            </ul>
            <Button
              onClick={() => document.getElementById("order")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-lg font-semibold"
            >
              Start Cleaning Today
            </Button>
          </div>
          <img
            src="/images/design-mode/H35596f002e49401d8e4ce7998d316af1D.jpg(1).avif"
            alt="Clean and healthy home"
            className="w-full rounded-2xl shadow-lg"
          />
        </div>

        {/* Benefit 4 */}
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <img
            src="/images/design-mode/Hcf8e958edaac430ba9349fcd8ecf3064x.jpg(1).avif"
            alt="Sweep AI app control"
            className="w-full rounded-2xl shadow-lg order-2 lg:order-1"
          />
          <div className="order-1 lg:order-2">
            <h3 className="mb-4 text-2xl font-bold text-foreground">Control at Your Fingertips</h3>
            <p className="mb-4 text-lg text-muted-foreground">
              Manage your Smart sweeper from anywhere. Start a quick clean before guests arrive, schedule routine
              maintenance, or check status from work.
            </p>
            <ul className="space-y-3 mb-6">
              <li className="flex gap-3 items-start">
                <Check className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-foreground">Real-time status updates</span>
              </li>
              <li className="flex gap-3 items-start">
                <Check className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-foreground">Schedule recurring cleanings on your terms</span>
              </li>
            </ul>
            <Button
              onClick={() => document.getElementById("order")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-lg font-semibold"
            >
              Order Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
