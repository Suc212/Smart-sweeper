import { Check } from 'lucide-react'

export default function ProductDetails() {
  const specifications = [
    { label: "Navigation", value: "360° LiDAR Scanning" },
    { label: "Coverage", value: "Up to 4,000 sq ft" },
    { label: "Runtime", value: "180 minutes per charge" },
    { label: "Noise Level", value: "55dB - Ultra Silent" },
    { label: "Dustbin Capacity", value: "0.6L Auto-emptying" },
    { label: "Battery", value: "Li-ion 3,500mAh" },
  ]

  return (
    <section style={{ borderColor: 'var(--border)' }} className="mx-auto max-w-6xl px-6 bg-card border-y py-10">
      <h2 className="mb-12 text-3xl font-bold text-foreground">The Sweep AI Difference</h2>
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <h3 className="mb-6 text-2xl font-bold text-foreground">Engineered for Excellence</h3>
          <p className="mb-6 text-lg text-muted-foreground">
            Built with cutting-edge technology and premium materials, Sweep AI combines powerful performance with
            elegant design. Every detail matters—from the whisper-quiet motor to the intelligent edge-cleaning brush.
          </p>
          <div className="grid gap-4 md:grid-cols-2 mb-8">
            {specifications.map((spec, index) => (
              <div key={index} style={{ borderColor: 'var(--border)' }} className="rounded-lg bg-muted p-4 border">
                <p className="text-xs font-semibold text-primary uppercase tracking-wide">{spec.label}</p>
                <p className="mt-2 text-lg font-bold text-foreground">{spec.value}</p>
              </div>
            ))}
          </div>
          <div className="space-y-3">
            <div className="flex gap-3 items-start">
              <Check className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
              <p className="text-foreground">
                <strong>Auto-Emptying Dustbin:</strong> Never touch dirt again—automatically empties into a sealed bag
              </p>
            </div>
            <div className="flex gap-3 items-start">
              <Check className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
              <p className="text-foreground">
                <strong>Obstacle Detection:</strong> Avoids stairs, wires, and furniture with millimeter precision
              </p>
            </div>
            <div className="flex gap-3 items-start">
              <Check className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
              <p className="text-foreground">
                <strong>Multi-Surface Cleaning:</strong> Seamlessly transitions from hardwood to carpet with adaptive
                suction
              </p>
            </div>
          </div>
        </div>
        <div>
          <img
            src="/robot-sweeper-in-action-cleaning-home.jpg"
            alt="Sweep AI in action cleaning a modern home"
            className="w-full rounded-2xl shadow-2xl"
          />
        </div>
      </div>
    </section>
  )
}
