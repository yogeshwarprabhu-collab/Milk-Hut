import aboutImg from "@/assets/about-farmers.jpg";

const About = () => {
  return (
    <section id="about" className="py-16 md:py-24">
      <div className="container grid md:grid-cols-2 gap-10 items-center">
        <div className="order-2 md:order-1">
          <h2 className="font-display text-3xl md:text-4xl">About Milk Hut</h2>
          <p className="mt-4 text-foreground/80 text-lg">
            We deliver farm-fresh milk and dairy crafted with care. Our herds are
            raised ethically, grazing on lush pastures, and our processes are
            designed to preserve purity and taste. Every batch is tested to meet
            strict quality standards, so your family enjoys the freshest dairy—
            just like nature intended.
          </p>
        </div>
        <div className="order-1 md:order-2">
          <div className="relative overflow-hidden rounded-xl shadow-[var(--shadow-soft)]">
            <img
              src={aboutImg}
              alt="Farmers milking cows in a sunlit barn"
              className="w-full h-[300px] md:h-[420px] object-cover hover-scale"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;