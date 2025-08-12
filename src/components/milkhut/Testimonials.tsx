import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import t1 from "@/assets/testimonial-1.jpg";
import t2 from "@/assets/testimonial-2.jpg";
import t3 from "@/assets/testimonial-3.jpg";

const testimonials = [
  {
    img: t1,
    name: "Priya S.",
    text: "The milk tastes so fresh—my kids love it! Delivery is always on time.",
  },
  {
    img: t2,
    name: "Raj M.",
    text: "Ghee and curd are top notch. Real farm flavor you can't find elsewhere.",
  },
  {
    img: t3,
    name: "Anita K.",
    text: "Butter is unbelievably creamy. Milk Hut is now our daily staple.",
  },
];

const Testimonials = () => (
  <section className="py-16 md:py-24">
    <div className="container">
      <h2 className="font-display text-3xl md:text-4xl text-center">What Our Customers Say</h2>
      <div className="relative mt-10">
        <Carousel opts={{ align: "start", loop: true }}>
          <CarouselContent>
            {testimonials.map((t) => (
              <CarouselItem key={t.name} className="md:basis-1/2 lg:basis-1/3">
                <Card className="p-6 h-full">
                  <CardContent className="flex flex-col items-center text-center gap-4 p-0">
                    <img
                      src={t.img}
                      alt={`Photo of ${t.name}`}
                      className="h-20 w-20 rounded-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                    <p className="text-foreground/80">“{t.text}”</p>
                    <span className="font-semibold">{t.name}</span>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </div>
  </section>
);

export default Testimonials;