import { useEffect, useRef } from "react";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Product images from public folder
const productImg1 = "/assests/product-img1.jpg";
const productImg2 = "/assests/product-img2.jpg";
const productImg3 = "/assests/product-img3.jpg";

interface Product {
  id: number;
  name: string;
  image: string;
  originalPrice: number;
  discountedPrice: number;
  description: string;
  bgColor: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Custom Frame",
    image: productImg1,
    originalPrice: 850,
    discountedPrice: 650,
    description: "Preserve your precious memories in a beautifully crafted custom frame",
    bgColor: "#C4548C",
  },
  {
    id: 2,
    name: "Custom Magazine",
    image: productImg2,
    originalPrice: 1400,
    discountedPrice: 1400,
    description: "Create your personalized magazine with stunning layouts",
    bgColor: "#C4548C",
  },
  {
    id: 3,
    name: "Photo Album",
    image: productImg3,
    originalPrice: 1500,
    discountedPrice: 1500,
    description: "A timeless collection of your favorite moments",
    bgColor: "#C4548C",
  },
  {
    id: 4,
    name: "Recap Reels",
    image: productImg1,
    originalPrice: 750,
    discountedPrice: 550,
    description: "Turn your photos into engaging video reels",
    bgColor: "#C4548C",
  },
];

const Products = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate title
      gsap.fromTo(
        titleRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
          },
        }
      );

      // Animate product cards
      cardsRef.current.forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: index * 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const addToRefs = (el: HTMLDivElement) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  return (
    <div className="min-h-screen bg-background font-body selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <main>
        <section
          id="product"
          ref={sectionRef}
          className="py-20 bg-gradient-to-b from-background to-muted/20"
        >
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div ref={titleRef} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
            <ShoppingBag className="w-4 h-4" />
            <span className="text-sm font-heading uppercase tracking-wider">
              Our Products
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-heading font-semibold text-foreground mb-4 uppercase tracking-wide">
            Explore Our Collection
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Transform your memories into tangible treasures with our premium
            printing services
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              ref={addToRefs}
              className="group relative bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              {/* Product Image Container */}
              <div
                className="relative aspect-[3/4] overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${product.bgColor} 0%, #F4E4D7 100%)`,
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <div className="relative w-full h-full">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-700 drop-shadow-2xl"
                    />
                  </div>
                </div>

                {/* Discount Badge */}
                {product.originalPrice !== product.discountedPrice && (
                  <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-heading font-semibold uppercase tracking-wider shadow-lg">
                    Save ₹{product.originalPrice - product.discountedPrice}
                  </div>
                )}

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-white text-center text-sm px-4">
                      {product.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                  {product.name}
                </h3>

                {/* Price */}
                <div className="flex items-center gap-3 mb-4">
                  {product.originalPrice !== product.discountedPrice ? (
                    <>
                      <span className="text-muted-foreground line-through text-sm">
                        ₹{product.originalPrice.toFixed(2)}
                      </span>
                      <span className="text-2xl font-heading font-bold text-primary">
                        ₹{product.discountedPrice.toFixed(2)}
                      </span>
                    </>
                  ) : (
                    <span className="text-2xl font-heading font-bold text-foreground">
                      From: ₹{product.discountedPrice.toFixed(2)}
                    </span>
                  )}
                </div>

                {/* CTA Button */}
                <Button className="w-full bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white rounded-full h-12 font-heading uppercase tracking-wider transition-all duration-300 group/btn">
                  <ShoppingBag className="w-4 h-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                  Select Options
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </div>

              {/* Decorative Corner */}
              <div className="absolute top-0 left-0 w-20 h-20 bg-primary/5 rounded-br-full transform -translate-x-10 -translate-y-10 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500" />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            Can't find what you're looking for? Let's create something custom!
          </p>
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-12 font-heading uppercase tracking-wider"
          >
            Request Custom Order
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Products;