import { Clock, Heart, Smartphone } from 'lucide-react'

export default function FeaturesHighlights() {
  const userBenefits = [
    {
      icon: Clock,
      title: "Save 10+ Hours Weekly",
      description:
        "Stop spending weekends vacuuming. Let Sweep AI handle the dirty work while you spend time on what matters.",
    },
    {
      icon: Heart,
      title: "Pristine Floors Always",
      description:
        "Schedule daily cleaning for consistently spotless floors. Never worry about dust or debris buildup again.",
    },
    {
      icon: Heart,
      title: "Healthier Home",
      description:
        "Reduces allergens and dust particles. Perfect for families with allergies, pets, or respiratory sensitivities.",
    },
    {
      icon: Smartphone,
      title: "Control from Anywhere",
      description:
        "Start, stop, or schedule cleaning from your phone. Get notifications and monitor progress in real-time.",
    },
  ]

  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <h2 className="mb-4 text-center text-3xl font-bold text-foreground">What Makes Smart Sweeper Different</h2>
      <p className="mb-12 text-center text-lg text-muted-foreground">
        The most trusted robot sweeper by over 500,000 satisfied customers
      </p>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {userBenefits.map((benefit, index) => {
          const Icon = benefit.icon
          return (
            <div key={index} style={{ borderColor: 'var(--border)' }} className="rounded-xl border bg-card p-6 hover:shadow-lg transition-shadow">
              <div className="mb-4 rounded-lg bg-accent p-3 w-fit">
                <Icon className="h-6 w-6 text-accent-foreground" />
              </div>
              <h3 className="mb-2 font-semibold text-foreground">{benefit.title}</h3>
              <p className="text-sm text-muted-foreground">{benefit.description}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
