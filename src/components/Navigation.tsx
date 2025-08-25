import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export const Navigation = () => {
  return (
    <motion.nav 
      className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-lg border-b border-border/50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <span className="text-lg md:text-xl font-bold">Proline Auto Dealers</span>
          </div>
          
          {/* Navigation Links - Hidden on mobile */}
          <div className="hidden lg:flex items-center space-x-8">
            <a href="#inventory" className="text-muted-foreground hover:text-primary smooth-transition">
              Inventory
            </a>
            <a href="#financing" className="text-muted-foreground hover:text-primary smooth-transition">
              Financing
            </a>
            <a href="#about" className="text-muted-foreground hover:text-primary smooth-transition">
              About
            </a>
            <a href="#contact" className="text-muted-foreground hover:text-primary smooth-transition">
              Contact
            </a>
          </div>
          
          {/* CTA Button */}
          <Button variant="default" className="automotive-gradient text-xs md:text-sm px-3 md:px-4">
            <span className="hidden sm:inline">Schedule A Call</span>
            <span className="sm:hidden">Schedule Call</span>
          </Button>
        </div>
      </div>
    </motion.nav>
  );
};
