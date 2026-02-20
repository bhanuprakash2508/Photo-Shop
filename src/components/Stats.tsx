import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: "50k+", label: "Photos Printed" },
  { value: "5k+", label: "Happy Customers" },
  { value: "15+", label: "Years Excellence" },
  { value: "4.9★", label: "Quality Rating" },
];

const Stats = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    
    gsap.fromTo(
      ".stat-item",
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
        },
      }
    );
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="py-20 bg-primary text-primary-foreground relative overflow-hidden"
    >
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item">
              <div className="text-4xl md:text-5xl font-heading font-semibold mb-2">
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-primary-foreground/70 font-medium tracking-wider uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
