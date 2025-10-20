import { Button } from "@/components/ui/button";
import { Calendar, Phone } from "lucide-react";

const BookingCTA = () => {
  return (
    <section className="py-24 px-6 bg-gradient-to-br from-primary/5 via-background to-secondary">
      <div className="container mx-auto max-w-4xl text-center">
        <div className="animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6">
            Ready to Experience Luxury?
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Book your appointment today and discover why P's Nail Lounge is Harare's 
            premier destination for discerning beauty enthusiasts
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button 
              size="lg" 
              className="text-lg px-10 py-7 elegant-shadow hover:scale-105 transition-all duration-300"
            >
              <Calendar className="mr-2 h-5 w-5" />
              Book an Appointment
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              className="text-lg px-10 py-7 border-2 hover:bg-secondary transition-all duration-300"
            >
              <Phone className="mr-2 h-5 w-5" />
              Call Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingCTA;
