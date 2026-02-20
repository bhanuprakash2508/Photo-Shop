import { Camera, Facebook, Instagram, Twitter, MapPin, Mail, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <Camera className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-xl leading-none uppercase tracking-wide">Mahavir</h3>
                <p className="text-[10px] text-background/50 uppercase tracking-[0.25em]">Color Lab</p>
              </div>
            </div>
            <p className="text-background/60 leading-relaxed text-sm">
              Preserving your precious moments with premium quality printing and personalized service since 2008.
            </p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-background/5 flex items-center justify-center hover:bg-primary transition-colors duration-300 group">
                  <Icon className="w-4 h-4 text-background/50 group-hover:text-primary-foreground transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-sm mb-6 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-3">
              {["Services", "Portfolio", "Pricing", "About Us", "Contact"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-background/50 hover:text-primary text-sm transition-colors duration-200">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold text-sm mb-6 uppercase tracking-wider">Services</h4>
            <ul className="space-y-3">
              {["Photo Printing", "Custom Frames", "Passport Photos", "Restoration", "Canvas Prints"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-background/50 hover:text-primary text-sm transition-colors duration-200">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-sm mb-6 uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                <span className="text-background/50 text-sm">
                  123, Main Market Road,<br />
                  Opp. City Center, Mumbai - 400001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-background/50 text-sm">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-background/50 text-sm">hello@mahavircolorlab.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-background/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/40 text-xs">
            © {new Date().getFullYear()} Mahavir Color Lab. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-background/40">
            <a href="#" className="hover:text-background transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-background transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
