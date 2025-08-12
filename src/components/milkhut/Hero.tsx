import heroImg from "@/assets/hero-milk-pour.jpg";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section id="home" className="relative">
      <div className="relative h-[68vh] md:h-[78vh] w-full overflow-hidden rounded-b-[2rem]">
        <img
          src={heroImg}
          alt="Fresh milk pouring into a glass with green pastures in the background"
          className="absolute inset-0 h-full w-full object-cover"
          loading="eager"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />
        <div className="relative z-10 h-full container flex flex-col items-start justify-end pb-12">
          <h1 className="font-display text-4xl md:text-6xl max-w-3xl leading-tight animate-fade-in">
            Milk Hut – Fresh Dairy Products
          </h1>
          <p className="mt-4 text-lg md:text-xl text-foreground/80 max-w-2xl animate-fade-in">
            From our farms to your table – pure, fresh, every day.
          </p>
          <div className="mt-8 animate-enter">
            <Button asChild size="lg" variant="hero">
              <a href="#products" aria-label="Explore products">Explore Products</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;