import { useEffect, useRef } from "react";
import { 
  Camera, 
  Image, 
  UserCheck, 
  Wand2, 
  CalendarDays, 
  Building2 
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Image,
    title: "Photo Printing",
    desc: "High-quality prints in various sizes, from wallet to large format.",
  },
  {
    icon: Camera,
    title: "Custom Frames",
    desc: "Beautiful frames and canvas prints to showcase your memories.",
  },
  {
    icon: UserCheck,
    title: "Passport & ID",
    desc: "Instant passport and visa photos compliant with all regulations.",
  },
  {
    icon: Wand2,
    title: "Restoration",
    desc: "Bring old, damaged photos back to life with digital restoration.",
  },
  {
    icon: CalendarDays,
    title: "Event Printing",
    desc: "On-site printing services for weddings, parties, and corporate events.",
  },
  {
    icon: Building2,
    title: "Corporate",
    desc: "Bulk printing solutions and professional branding materials.",
  },
];

const Services = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".service-card",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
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
    <section id="services" ref={sectionRef} className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-semibold text-foreground uppercase tracking-wide">
            Our Services
          </h2>
          <p className="text-muted-foreground mt-4 text-base">
            We offer a comprehensive range of photography and printing services tailored to your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="service-card p-8 rounded-lg bg-card border border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-3 uppercase tracking-wide">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
