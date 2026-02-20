import { useState, useEffect } from "react";
import { Menu, X, Camera } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services", isHash: true },
    { name: "Process", href: "#process", isHash: true },
    { name: "Gallery", href: "#gallery", isHash: true },
    { name: "Testimonials", href: "#testimonials", isHash: true },
    { name: "Contact", href: "#contact", isHash: true },
    { name: "Products", href: "/products", isHash: false },
    { name: "Magazines", href: "/magazines", isHash: false }
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
            <Camera className="w-5 h-5 text-primary-foreground group-hover:scale-110 transition-transform duration-300" />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-semibold text-xl tracking-wide text-foreground leading-none uppercase">
              Mahavir
            </span>
            <span className="font-body text-[10px] tracking-[0.25em] text-muted-foreground font-medium uppercase">
              Color Lab
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <span key={link.name} className="flex items-center gap-8">
              {link.isHash ? (
                <a
                  href={link.href}
                  className="text-sm font-heading font-medium text-foreground/70 hover:text-primary transition-colors uppercase tracking-wider"
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  to={link.href}
                  className="text-sm font-heading font-medium text-foreground/70 hover:text-primary transition-colors uppercase tracking-wider"
                >
                  {link.name}
                </Link>
              )}
              {i < navLinks.length - 1 && (
                <span className="text-border">/</span>
              )}
            </span>
          ))}
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6 font-heading uppercase tracking-wider text-sm">
            Get Started
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-foreground p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b shadow-xl md:hidden z-40">
          <div className="flex flex-col p-6 space-y-4">
            {navLinks.map((link) => (
              link.isHash ? (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-lg font-heading font-medium text-foreground hover:text-primary uppercase tracking-wider"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-lg font-heading font-medium text-foreground hover:text-primary uppercase tracking-wider"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              )
            ))}
            <Button className="w-full bg-primary text-primary-foreground mt-4 font-heading uppercase tracking-wider">
              Get Started
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
