import { Leaf, Sprout, Truck } from "lucide-react";

const items = [
  {
    icon: Leaf,
    title: "Freshly Sourced",
    text: "Milk collected daily from healthy, happy cows.",
  },
  {
    icon: Sprout,
    title: "100% Organic",
    text: "No hormones or antibiotics—just pure goodness.",
  },
  { icon: Truck, title: "Doorstep Delivery", text: "Chilled and delivered right to you." },
];

const Features = () => (
  <section className="py-16 md:py-20">
    <div className="container">
      <h2 className="font-display text-3xl md:text-4xl text-center">Why Choose Us</h2>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {items.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="rounded-xl border bg-card p-6 text-center hover-scale"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-secondary">
              <Icon className="text-primary" />
            </div>
            <h3 className="mt-4 text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm text-foreground/70">{text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Features;