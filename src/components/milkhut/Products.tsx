import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import milkImg from "@/assets/milk.jpg";
import gheeImg from "@/assets/ghee.jpg";
import curdImg from "@/assets/curd.jpg";

const products = [
  {
    name: "Fresh Cow Milk",
    desc: "Pure, pasteurized milk from grass-fed cows.",
    img: milkImg,
    alt: "Bottle of fresh cow milk",
    quantities: [
      { label: "Half Litre", price: 22 },
      { label: "One Litre", price: 44 }
    ]
  },
  {
    name: "Ghee",
    desc: "Golden, aromatic clarified butter.",
    img: gheeImg,
    alt: "Jar of ghee",
    quantities: [
      { label: "250g", price: 165 },
      { label: "500g", price: 330 },
      { label: "1kg", price: 660 }
    ]
  },
  {
    name: "Curd",
    desc: "Thick, creamy curd made traditionally.",
    img: curdImg,
    alt: "Bowl of curd",
    quantities: [
      { label: "500g", price: 35 },
      { label: "1kg", price: 70 }
    ]
  },
];

const Products = () => {
  const { toast } = useToast();
  const [selectedQuantities, setSelectedQuantities] = useState<{[key: string]: number}>({});

  const handleQuantityChange = (productName: string, index: number) => {
    setSelectedQuantities(prev => ({
      ...prev,
      [productName]: index
    }));
  };

  const getProductPrice = (product: any) => {
    if (product.quantities) {
      const selectedIndex = selectedQuantities[product.name] || 0;
      return product.quantities[selectedIndex].price;
    }
    return product.price;
  };

  const getProductQuantity = (product: any) => {
    if (product.quantities) {
      const selectedIndex = selectedQuantities[product.name] || 0;
      return product.quantities[selectedIndex].label;
    }
    return null;
  };

  return (
    <section id="products" className="py-16 md:py-24 bg-secondary/40">
      <div className="container">
        <h2 className="font-display text-3xl md:text-4xl text-center">Featured Products</h2>
        <p className="mt-2 text-center text-foreground/70 max-w-2xl mx-auto">
          Discover our most-loved dairy essentials.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 justify-center">
          {products.map((p) => (
            <Card key={p.name} className="group overflow-hidden border bg-card/70 backdrop-blur mx-auto">
              <CardHeader>
                <CardTitle className="text-xl">{p.name}</CardTitle>
                {p.quantities && (
                  <div className="flex gap-2 mt-2">
                    {p.quantities.map((qty, index) => (
                      <Button
                        key={qty.label}
                        variant={selectedQuantities[p.name] === index ? "default" : "outline"}
                        size="sm"
                        onClick={() => handleQuantityChange(p.name, index)}
                        className="text-xs"
                      >
                        {qty.label}
                      </Button>
                    ))}
                  </div>
                )}
              </CardHeader>
              <CardContent className="pt-0">
                <div className="overflow-hidden rounded-lg">
                  <img
                    src={p.img}
                    alt={p.alt}
                    className="h-40 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <p className="mt-3 text-sm text-foreground/70">{p.desc}</p>
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <span className="font-semibold">₹{getProductPrice(p)}</span>
                    {getProductQuantity(p) && (
                      <span className="text-sm text-muted-foreground ml-2">({getProductQuantity(p)})</span>
                    )}
                  </div>
                  <Button
                    variant="default"
                    onClick={() =>
                      toast({
                        title: "Added to cart",
                        description: `${p.name} ${getProductQuantity(p) ? `(${getProductQuantity(p)})` : ''} has been added to your cart.`,
                      })
                    }
                    aria-label={`Add ${p.name} to cart`}
                  >
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;