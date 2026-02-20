import { useEffect, useRef } from "react";
import { Star, Quote } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Professional Photographer",
    location: "Mumbai",
    content: "The color accuracy is simply unmatched. Mahavir Color Lab understands the nuances of professional printing perfectly.",
    rating: 5,
    avatar: "PS",
  },
  {
    name: "Rahul Verma",
    role: "Art Director",
    location: "Delhi",
    content: "Fast turnaround and exceptional quality. Their canvas prints have become a staple in my gallery exhibitions.",
    rating: 5,
    avatar: "RV",
  },
  {
    name: "Anita Desai",
    role: "Home Decor Enthusiast",
    location: "Pune",
    content: "I restored my grandparents' old wedding photos here. The results brought tears to my eyes. Thank you!",
    rating: 5,
    avatar: "AD",
  },
];

const Testimonials = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".testimonial-card",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="testimonials" ref={sectionRef} className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-semibold text-foreground uppercase tracking-wide">
            Our Reviews
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
            Every review is a love letter from someone who trusted us with their most personal moments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div key={index} className="testimonial-card p-8 rounded-lg bg-card border border-border hover:shadow-lg transition-all duration-300">
              <Quote className="w-8 h-8 text-primary/20 mb-4" />
              
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              
              <p className="text-muted-foreground mb-6 leading-relaxed text-sm">
                {t.content}
              </p>
              
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-primary text-primary-foreground font-heading font-semibold text-sm">
                    {t.avatar}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-heading font-semibold text-foreground text-sm">{t.name}</h4>
                  <p className="text-xs text-muted-foreground">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
