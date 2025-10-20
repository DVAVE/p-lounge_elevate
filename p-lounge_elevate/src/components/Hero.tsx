import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-salon.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(241, 90, 143, 0.15), rgba(255, 255, 255, 0.95)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="max-w-4xl mx-auto animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl lg:text-8xl mb-6 text-foreground">
            P's Nail Lounge
          </h1>
          
          <p className="text-xl md:text-2xl mb-4 text-muted-foreground font-light tracking-wide">
            Where Luxury Meets Beauty
          </p>
          
          <p className="text-base md:text-lg mb-12 text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed">
            Experience Harare's most exclusive destination for premium nail care, 
            rejuvenating facials, luxurious pedicures, and stunning eyelash artistry
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="text-lg px-8 py-6 elegant-shadow hover:scale-105 transition-all duration-300"
            >
              Book Your Experience
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              className="text-lg px-8 py-6 border-2 hover:bg-secondary transition-all duration-300"
            >
              View Services
            </Button>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};

export default Hero;
