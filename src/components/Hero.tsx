import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import gsap from "gsap";
import slideImage1 from "/assests/slide-image1.jpg";
import slideImage2 from "/assests/slide-image2.jpg";
import slideImage3 from "/assests/slide-image3.jpg";
import slideImage4 from "/assests/slide-image4.jpg";
import slideImage5 from "/assests/slide-image5.jpg";
import slideImage6 from "/assests/slide-image6.jpg";
import heroSideImage from "/assests/Hero-side-image.webp";

const slideImages = [
  slideImage1,
  slideImage2,
  slideImage3,
  slideImage4,
  slideImage5,
  slideImage6,
];

const Hero = () => {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const sideImageRef = useRef<HTMLDivElement>(null);
  const rightImageRef = useRef<HTMLDivElement>(null);
  
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      sideImageRef.current,
      { x: -60, opacity: 0, rotate: 0 },
      { x: 0, opacity: 1, rotate: -3, duration: 1.4, ease: "power2.out" }
    )
      .fromTo(
        headingRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2 },
        "-=0.8"
      )
      .fromTo(
        textRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 },
        "-=0.8"
      )
      .fromTo(
        ctaRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        "-=0.6"
      )
      .fromTo(
        rightImageRef.current,
        { x: 60, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.4, ease: "power2.out" },
        "-=1.2"
      );
  }, []);

  // Auto rotate carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen flex items-center pt-20 overflow-hidden bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          
          {/* Left Side - Magazine Carousel */}
          <div 
            ref={sideImageRef}
            className="flex-1 relative w-full max-w-[400px] lg:max-w-[320px] order-1 lg:order-1"
          >
            <div className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform duration-700">
              <img 
                src={slideImages[currentSlide]} 
                alt="Magazine showcase" 
                className="w-full h-full object-cover"
              />
              
              {/* Carousel Indicators */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                {slideImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentSlide 
                        ? "bg-white w-8" 
                        : "bg-white/50 hover:bg-white/70"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Center Content */}
          <div className="flex-1 text-center z-10 order-2 lg:order-2">
            <h1 
              ref={headingRef}
              className="text-4xl lg:text-5xl xl:text-6xl font-heading font-bold text-foreground leading-[1.2] mb-6 uppercase tracking-wide"
            >
              Your Memories<br />
              Archived Forever
            </h1>
            
            <p 
              ref={textRef}
              className="text-sm lg:text-base text-muted-foreground max-w-md mx-auto mb-8 leading-relaxed"
            >
              Your memories deserve more than a screen. With My Story Archive Magazines, we turn your stories into beautifully crafted keepsakes that you can hold, share, and cherish forever. Let your memories live on! beautifully captured, forever preserved.
            </p>
            
            <div 
              ref={ctaRef}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
            >
              <Button 
                size="lg" 
                className="rounded-full h-12 px-8 bg-amber-800 hover:bg-amber-900 text-white font-heading uppercase tracking-wider w-full sm:w-auto"
              >
                Shop Magazine
              </Button>
              
              <Button 
                variant="outline" 
                size="lg" 
                className="rounded-full h-12 px-8 border-2 border-amber-800 text-amber-800 hover:bg-amber-800 hover:text-white font-heading uppercase tracking-wider transition-all duration-300 w-full sm:w-auto"
              >
                Shop Collection
              </Button>
            </div>
          </div>

          {/* Right Side - Wedding Image */}
          <div 
            ref={rightImageRef}
            className="hidden lg:flex flex-1 relative w-full max-w-[400px] lg:max-w-[320px] order-3"
          >
            <div className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-700">
              <img 
                src={heroSideImage} 
                alt="Wedding photography" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;
