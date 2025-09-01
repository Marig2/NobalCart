import { Card, CardContent } from "@/components/ui/card"
import { UtensilsCrossed, Beef, Fish, Cookie, Package, ShoppingCart, Car, Plane, HardHat, Truck } from "lucide-react"

export function Industries() {
  const industries = [
    { icon: UtensilsCrossed, name: "Food & Beverage Manufacturing", emoji: "🍽️" },
    { icon: Beef, name: "Dairy, Meat & Poultry", emoji: "🧀" },
    { icon: Fish, name: "Seafood & Aquaculture", emoji: "🐟" },
    { icon: Cookie, name: "Bakery, Snacks & Confectionery", emoji: "🧁" },
    { icon: Package, name: "Packaging & Logistics", emoji: "📦" },
    { icon: ShoppingCart, name: "Food Retail Chains", emoji: "🛒" },
    { icon: Car, name: "Automotive Manufacturing", emoji: "🚗" },
    { icon: Plane, name: "Aerospace & Defense", emoji: "✈️" },
    { icon: HardHat, name: "Construction & Engineering", emoji: "🏗️" },
    { icon: Truck, name: "Transport & Supply Chain Logistics", emoji: "🚚" },
  ]

  return (
    <section id="industries" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            🏭 Industries We Serve
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">Auditing Excellence Across Sectors</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {industries.map((industry, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6 text-center">
                <div className="mb-4 flex justify-center">
                  <div className="p-3 rounded-full bg-accent/10 group-hover:bg-accent/20 transition-colors">
                    <industry.icon className="h-8 w-8 text-accent" />
                  </div>
                </div>
                <div className="text-2xl mb-2">{industry.emoji}</div>
                <h3 className="font-semibold text-foreground text-sm text-balance leading-tight">{industry.name}</h3>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
