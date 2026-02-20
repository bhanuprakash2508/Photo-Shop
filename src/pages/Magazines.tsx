import { useEffect, useRef, useState } from "react";
import { Book, Heart, Eye, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Magazine images from public folder
const magazineImg1 = "/assests/magazine-img1.webp";
const magazineImg2 = "/assests/magazine-img2.webp";
const magazineImg3 = "/assests/magazine-img3.jpg";

interface Magazine {
  id: number;
  title: string;
  subtitle: string;
  pages: string;
  category: string;
  image: string;
  colors: {
    primary: string;
    secondary: string;
  };
}

const magazines: Magazine[] = [
  {
    id: 1,
    title: "Magazine Collection",
    subtitle: "Volume 1",
    pages: "32 Pages: Premium Magazine",
    category: "Birthday",
    image: magazineImg1,
    colors: { primary: "#FFB6A3", secondary: "#FFF4E6" },
  },
  {
    id: 2,
    title: "Special Edition",
    subtitle: "Memories Forever",
    pages: "24 Pages: Essentials Magazine",
    category: "Couple",
    image: magazineImg2,
    colors: { primary: "#A0826D", secondary: "#E8DED3" },
  },
  {
    id: 3,
    title: "Celebration Dreams",
    subtitle: "Your Moments",
    pages: "28 Pages: Celebration Magazine",
    category: "Wedding",
    image: magazineImg3,
    colors: { primary: "#1A2B4A", secondary: "#FFD700" },
  },
];

const Magazines = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const magazinesRef = useRef<HTMLDivElement[]>([]);
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const categories = ["All", "Birthday", "Couple", "Wedding", "Valentine", "Travel"];

  const filteredMagazines =
    activeFilter === "All"
      ? magazines
      : magazines.filter((mag) => mag.category === activeFilter);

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

      // Animate magazine cards with stagger
      magazinesRef.current.forEach((card, index) => {
        if (card) {
          gsap.fromTo(
            card,
            {
              y: 100,
              opacity: 0,
              rotateY: -15,
            },
            {
              y: 0,
              opacity: 1,
              rotateY: 0,
              duration: 1,
              delay: index * 0.08,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 85%",
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [filteredMagazines]);

  const addToRefs = (el: HTMLDivElement) => {
    if (el && !magazinesRef.current.includes(el)) {
      magazinesRef.current.push(el);
    }
  };

  return (
    <div className="min-h-screen bg-background font-body selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <main>
        <section
          id="magazines"
          ref={sectionRef}
          className="py-20 bg-gradient-to-b from-muted/20 to-background relative overflow-hidden"
        >
      {/* Decorative Background Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Title */}
        <div ref={titleRef} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
            <Book className="w-4 h-4" />
            <span className="text-sm font-heading uppercase tracking-wider">
              Magazine Samples
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-heading font-semibold text-foreground mb-4 uppercase tracking-wide">
            Story-Telling Designs
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Explore our curated collection of beautifully crafted magazine templates
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-2 rounded-full font-heading text-sm uppercase tracking-wider transition-all duration-300 ${
                  activeFilter === category
                    ? "bg-primary text-white shadow-lg scale-105"
                    : "bg-white text-foreground hover:bg-primary/10 border border-border"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Magazines Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {filteredMagazines.map((magazine, index) => (
            <div
              key={magazine.id}
              ref={addToRefs}
              className="group relative perspective-1000"
            >
              <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden transform transition-all duration-700 group-hover:shadow-2xl group-hover:-translate-y-2">
                {/* Magazine Image Container */}
                <div
                  className="relative aspect-[3/4] overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${magazine.colors.primary} 0%, ${magazine.colors.secondary} 100%)`,
                  }}
                >
                  <div className="absolute inset-0 p-6 flex items-center justify-center">
                    <div className="relative w-full h-full transform group-hover:scale-105 group-hover:rotate-2 transition-all duration-700">
                      <img
                        src={magazine.image}
                        alt={magazine.title}
                        className="w-full h-full object-contain drop-shadow-2xl"
                      />
                      
                      {/* 3D Effect Shadow */}
                      <div className="absolute inset-0 bg-gradient-to-br from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    </div>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="text-xs font-heading font-semibold text-foreground uppercase tracking-wider">
                      {magazine.category}
                    </span>
                  </div>

                  {/* Hover Actions */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                    <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-primary hover:text-white transition-colors duration-300">
                      <Heart className="w-4 h-4" />
                    </button>
                    <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-primary hover:text-white transition-colors duration-300">
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Hover Overlay with Shine Effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
                </div>

                {/* Magazine Info */}
                <div className="p-6 bg-white">
                  <div className="mb-3">
                    <p className="text-xs text-primary font-heading font-semibold uppercase tracking-wider mb-1">
                      {magazine.pages}
                    </p>
                    <h3 className="text-2xl font-heading font-bold text-foreground leading-tight mb-1">
                      {magazine.title}
                    </h3>
                    <p className="text-sm text-muted-foreground italic">
                      {magazine.subtitle}
                    </p>
                  </div>

                  {/* Decorative Line */}
                  <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent mb-4" />

                  {/* Magazine Stats */}
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-primary" />
                      <span>Premium Quality</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Book className="w-3 h-3 text-primary" />
                      <span>Customizable</span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Button className="w-full bg-primary hover:bg-primary/90 text-white rounded-full h-11 font-heading uppercase tracking-wider text-sm group/btn">
                    View Sample
                    <Eye className="w-4 h-4 ml-2 group-hover/btn:scale-110 transition-transform" />
                  </Button>
                </div>

                {/* Corner Fold Effect */}
                <div className="absolute top-0 right-0 w-0 h-0 border-l-[40px] border-l-transparent border-t-[40px] border-t-primary/20 group-hover:border-t-primary/40 transition-colors duration-500" />
              </div>

              {/* 3D Shadow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl transform translate-y-2 translate-x-2 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="mt-20 text-center relative">
          <div className="inline-block relative">
            <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-full" />
            <div className="relative bg-white rounded-3xl p-12 shadow-xl border border-border/50">
              <h3 className="text-3xl font-heading font-bold text-foreground mb-4 uppercase tracking-wide">
                Start Your Magazine
              </h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Create a personalized magazine that tells your unique story with our
                easy-to-use design tools
              </p>
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white rounded-full px-10 h-14 font-heading uppercase tracking-wider text-base shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Book className="w-5 h-5 mr-2" />
                Start My Magazine
              </Button>
            </div>
          </div>
        </div>
      </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Magazines;