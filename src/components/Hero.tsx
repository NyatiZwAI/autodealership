import { Button } from "@/components/ui/button";
import { Car3DViewer } from "./Car3DViewer";
import heroCarImage from "@/assets/hero-car.jpg";
import { motion } from "framer-motion";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background gradient */}
      <div className="absolute inset-0 hero-gradient" />
      
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 md:w-96 h-64 md:h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-48 md:w-64 h-48 md:h-64 bg-automotive-glow/20 rounded-full blur-2xl animate-float" style={{ animationDelay: '2s' }} />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left content */}
          <motion.div 
            className="text-center lg:text-left order-2 lg:order-1"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1 
              className="text-3xl sm:text-4xl lg:text-6xl xl:text-7xl font-bold mb-4 lg:mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Drive Away
              <span className="block text-gradient">With Your</span>
              Car Today
            </motion.h1>
            
            <motion.p 
              className="text-base sm:text-lg lg:text-xl text-muted-foreground mb-6 lg:mb-8 max-w-lg mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Experience luxury, performance, and innovation like never before. 
              Discover our premium collection of vehicles with immersive 3D viewing.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-3 lg:gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Button variant="default" size="lg" className="automotive-gradient automotive-glow text-sm lg:text-lg px-6 lg:px-8 py-4 lg:py-6">
                Explore Inventory
              </Button>
              <Button variant="outline" size="lg" className="text-sm lg:text-lg px-6 lg:px-8 py-4 lg:py-6 border-primary hover:bg-primary/10">
                <span className="hidden sm:inline">Schedule A Call</span>
                <span className="sm:hidden">Schedule Call</span>
              </Button>
            </motion.div>
            
            <motion.div 
              className="flex items-center justify-center lg:justify-start gap-4 sm:gap-6 lg:gap-8 mt-8 lg:mt-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <div className="text-center">
                <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-primary">150+</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Vehicles Available</div>
              </div>
              <div className="w-px h-8 lg:h-12 bg-border" />
              <div className="text-center">
                <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-primary">98%</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Customer Satisfaction</div>
              </div>
              <div className="w-px h-8 lg:h-12 bg-border" />
              <div className="text-center">
                <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-primary">15+</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Years Experience</div>
              </div>
            </motion.div>
          </motion.div>
          
          {/* Right content - 3D Car Viewer */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative order-1 lg:order-2"
          >
            <div className="relative">
              {/* Background image for fallback */}
              <div 
                className="absolute inset-0 rounded-xl bg-cover bg-center opacity-20"
                style={{ backgroundImage: `url(${heroCarImage})` }}
              />
              <Car3DViewer />
              
              {/* Floating UI elements */}
              <motion.div 
                className="absolute top-2 right-2 lg:top-4 lg:right-4 bg-card/80 backdrop-blur-sm rounded-lg p-2 lg:p-3 border border-border"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1.2 }}
              >
                <div className="text-xs lg:text-sm font-medium">360° Interactive View</div>
                <div className="text-xs text-muted-foreground hidden sm:block">Drag to rotate • Scroll to zoom</div>
              </motion.div>
              
              <motion.div 
                className="absolute bottom-2 left-2 lg:bottom-4 lg:left-4 bg-card/80 backdrop-blur-sm rounded-lg p-2 lg:p-3 border border-border"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1.4 }}
              >
                <div className="text-xs lg:text-sm font-medium text-primary">Featured Model</div>
                <div className="text-xs text-muted-foreground">Premium Sport Sedan</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
