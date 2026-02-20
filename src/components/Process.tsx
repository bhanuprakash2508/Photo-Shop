import { useEffect, useRef } from "react";
import { UploadCloud, Settings, PenTool, CheckCircle, PackageCheck } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { icon: UploadCloud, title: "Upload Photos", desc: "Easily upload your high-res images securely." },
  { icon: Settings, title: "Choose Options", desc: "Select size, paper type, and framing options." },
  { icon: PenTool, title: "We Process", desc: "Our experts enhance and print with precision." },
  { icon: CheckCircle, title: "Quality Check", desc: "Rigorous inspection for perfect colors." },
  { icon: PackageCheck, title: "Fast Delivery", desc: "Securely packaged and shipped to your door." },
];

const Process = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 60%",
            end: "bottom 80%",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        ".process-step",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.2,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: section,
            start: "top 70%",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="process" ref={sectionRef} className="py-24 bg-card overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-heading font-semibold text-foreground uppercase tracking-wide">
            How It Works
          </h2>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute top-12 left-0 w-full h-[2px] bg-border -z-10">
            <div 
              ref={lineRef} 
              className="h-full bg-primary origin-left transform scale-x-0" 
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="process-step flex flex-col items-center text-center group">
                <div className="w-24 h-24 rounded-full bg-background border-2 border-border flex items-center justify-center mb-6 group-hover:border-primary transition-colors duration-300 relative z-10">
                  <step.icon className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                  <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-heading font-semibold text-xs">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-sm font-heading font-semibold mb-2 uppercase tracking-wider text-foreground">{step.title}</h3>
                <p className="text-xs text-muted-foreground px-2">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
