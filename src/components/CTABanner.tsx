import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CTABanner = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { scale: 0.95, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-20 px-4 md:px-8">
      <div 
        ref={sectionRef}
        className="container mx-auto relative rounded-2xl overflow-hidden shadow-xl bg-primary p-12 md:p-20 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-12"
      >
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-heading font-semibold text-primary-foreground mb-6 leading-tight uppercase tracking-wide">
            Ready to Print <br/> Your Memories?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-lg leading-relaxed">
            Get <span className="font-semibold">₹100 OFF</span> on your first order. Use code: <span className="font-mono bg-primary-foreground/10 px-2 py-1 rounded">FIRST100</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button size="lg" className="rounded-full bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-heading h-12 px-8 uppercase tracking-wider">
              Start Your Order Now
            </Button>
            <Button variant="outline" size="lg" className="rounded-full border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 bg-transparent font-heading h-12 px-8 uppercase tracking-wider">
              View Pricing
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="relative z-10 hidden md:block">
           <div className="w-56 h-56 md:w-64 md:h-64 bg-primary-foreground/10 backdrop-blur-sm rounded-xl border border-primary-foreground/20 flex items-center justify-center">
              <div className="text-center p-6">
                 <div className="text-5xl font-heading font-semibold text-primary-foreground mb-2">15+</div>
                 <div className="text-sm text-primary-foreground/70 uppercase tracking-[0.2em]">Years of Excellence</div>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default CTABanner;
