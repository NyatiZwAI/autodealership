import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import jeep from "@/assets/vehicles/jeep.jpg";
import polo from "@/assets/vehicles/polo.jpg";
import gti from "@/assets/vehicles/gti.jpg";
import hilux from "@/assets/vehicles/hilux.jpg";
import audi from "@/assets/vehicles/audi.jpg";
import bmw from "@/assets/vehicles/bmw.jpg";

const vehicles = [
  {
    id: 1,
    name: "Premium Off Road",
    type: "Luxury",
    price: "R89,999",
    originalPrice: "R95,999",
    image: jeep,
    features: ["Turbocharged V6", "AWD", "Premium Sound", "Adaptive Cruise"],
    year: "2024",
    mileage: "22k km",
    color: "Deep Red"
  },
  {
    id: 2,
    name: "Executive Sport",
    type: "Premium",
    price: "R125,999",
    originalPrice: "R132,999",
    image: gti,
    features: ["V8 Engine", "3rd Row Seating", "Panoramic Roof", "360° Camera"],
    year: "2024",
    mileage: "15k km",
    color: "Silver"
  },
  {
    id: 3,
    name: "Electric Performance",
    type: "Electric",
    price: "R79,999",
    originalPrice: "R84,999",
    image: polo,
    features: ["Dual Motor", "Autopilot", "Supercharging", "Premium Interior"],
    year: "2024",
    mileage: "8k km",
    color: "Silver"
  },
  {
    id: 4,
    name: "4x4",
    type: "M/D",
    price: "R59,999",
    originalPrice: "R77,999",
    image: hilux,
    features: ["Dual Motor", "Autopilot", "Supercharging", "Premium Interior"],
    year: "2024",
    mileage: "5k km",
    color: "Black"
  },
  {
    id: 5,
    name: "4x4",
    type: "M/D",
    price: "R59,999",
    originalPrice: "R77,999",
    image: audi,
    features: ["Dual Motor", "Autopilot", "Supercharging", "Premium Interior"],
    year: "2024",
    mileage: "5k km",
    color: "Black"
  },
  {
    id: 6,
    name: "4x4",
    type: "M/D",
    price: "R59,999",
    originalPrice: "R77,999",
    image: bmw,
    features: ["Dual Motor", "Autopilot", "Supercharging", "Premium Interior"],
    year: "2024",
    mileage: "5k km",
    color: "Black"
  }


];

export const FeaturedVehicles = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Vehicles</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our handpicked selection of premium vehicles, each offering 
            exceptional performance and luxury.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {vehicles.map((vehicle, index) => (
            <motion.div
              key={vehicle.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="group hover:shadow-2xl smooth-transition border-border/50 hover:border-primary/50 overflow-hidden">
                <div className="relative">
                  <div className="h-48 bg-gradient-to-br from-muted to-muted-foreground/20 flex items-center justify-center">
                    <img
                      src={vehicle.image}
                      alt={vehicle.name}
                      className="w-full object-cover"
                    />
                  </div>
                  <Badge className="absolute top-4 right-4 automotive-gradient">
                    {vehicle.type}
                  </Badge>
                  {vehicle.originalPrice !== vehicle.price && (
                    <Badge variant="destructive" className="absolute top-4 left-4">
                      Sale
                    </Badge>
                  )}
                </div>
                
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl group-hover:text-primary smooth-transition">
                        {vehicle.name}
                      </CardTitle>
                      <p className="text-muted-foreground text-sm">
                        {vehicle.year} • {vehicle.mileage} • {vehicle.color}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">{vehicle.price}</div>
                      {vehicle.originalPrice !== vehicle.price && (
                        <div className="text-sm text-muted-foreground line-through">
                          {vehicle.originalPrice}
                        </div>
                      )}
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {vehicle.features.map((feature, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                    
                    <div className="flex gap-2">
                      <Button className="flex-1 automotive-gradient">
                        View Details
                      </Button>
                      <Button variant="outline" className="hover:bg-primary/10">
                        3D View
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <Button variant="outline" size="lg" className="px-8 border-primary hover:bg-primary/10">
            View All Inventory
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
