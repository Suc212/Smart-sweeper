"use client"

import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <div className="mb-4 inline-block rounded-full bg-accent px-4 py-2">
            <span className="text-sm font-semibold text-accent-foreground">✨ The Future of Home Cleaning</span>
          </div>
          <h1 className="mb-6 text-5xl font-bold leading-tight text-foreground">
            Reclaim your <span className="text-primary">weekends</span>
          </h1>
          <p className="mb-8 text-lg text-muted-foreground">
            Stop wasting time on manual Sweeping. This smart sweeper cleans your entire home intelligently while you
            relax, work, or spend time with loved ones.
          </p>
          <div className="flex gap-4">
            <Button
              onClick={() => document.getElementById("order")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-lg font-semibold"
            >
              Order Now
            </Button>
          </div>
          <div className="mt-8 flex gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Check className="h-5 w-5 text-primary" />
              <span>30-Day Money Back</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-5 w-5 text-primary" />
              <span>Free Delivery</span>
            </div>
          </div>
        </div>
        <div className="relative">
          <img
            src="/images/design-mode/H088065e9424749d1a5337342c8f57d3cX.jpg_Q75.jpg.avif"
            alt="Sweep AI Robot Sweeper"
            className="w-full rounded-2xl shadow-2xl"
          />
        </div>
      </div>
    </section>
  )
}
