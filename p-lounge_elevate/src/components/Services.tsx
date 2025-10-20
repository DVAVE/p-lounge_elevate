import { Card } from "@/components/ui/card";
import nailsImage from "@/assets/service-nails.jpg";
import facialsImage from "@/assets/service-facials.jpg";
import pedicureImage from "@/assets/service-pedicure.jpg";
import eyelashesImage from "@/assets/service-eyelashes.jpg";

const services = [
  {
    title: "Premium Nails",
    description: "Exquisite manicures featuring the finest polishes and nail art. From classic elegance to bold statements, our expert technicians create perfection at your fingertips.",
    image: nailsImage,
  },
  {
    title: "Luxury Facials",
    description: "Rejuvenating facial treatments using premium skincare products. Achieve radiant, glowing skin with our customized facial experiences tailored to your unique needs.",
    image: facialsImage,
  },
  {
    title: "Indulgent Pedicures",
    description: "Pamper your feet with our signature pedicure treatments. Relax in luxury as we transform your feet with meticulous care and attention to every detail.",
    image: pedicureImage,
  },
  {
    title: "Stunning Eyelashes",
    description: "Professional eyelash extensions and treatments for captivating eyes. Enhance your natural beauty with lush, dramatic lashes that last.",
    image: eyelashesImage,
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 px-6 bg-gradient-to-b from-background to-secondary">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6">Our Services</h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-light">
            Indulge in our curated selection of premium beauty treatments
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <Card 
              key={service.title}
              className="overflow-hidden group cursor-pointer border-0 soft-shadow hover:elegant-shadow transition-all duration-500 animate-scale-in bg-card"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-80 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <h3 className="absolute bottom-6 left-6 text-3xl text-white font-playfair">
                  {service.title}
                </h3>
              </div>
              
              <div className="p-8">
                <p className="text-muted-foreground leading-relaxed font-light">
                  {service.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
