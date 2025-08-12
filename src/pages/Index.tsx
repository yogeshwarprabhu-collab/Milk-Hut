import Header from "@/components/milkhut/Header";
import Hero from "@/components/milkhut/Hero";
import About from "@/components/milkhut/About";
import Features from "@/components/milkhut/Features";
import Products from "@/components/milkhut/Products";
import Testimonials from "@/components/milkhut/Testimonials";
import Newsletter from "@/components/milkhut/Newsletter";
import Footer from "@/components/milkhut/Footer";

const Index = () => {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Milk Hut",
    url: "/",
    slogan: "From our farms to your table – pure, fresh, every day.",
    sameAs: [],
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <About />
        <Features />
        <Products />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
    </div>
  );
};

export default Index;
