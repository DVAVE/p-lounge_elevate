import { MapPin, Heart, Award } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-24 px-6 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl mb-6">About P's Nail Lounge</h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed font-light">
              Nestled in the heart of Harare, Zimbabwe, P's Nail Lounge is your sanctuary 
              of sophistication and self-care. We've redefined beauty services by combining 
              world-class techniques with warm Zimbabwean hospitality.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed font-light">
              Our team of skilled artisans is dedicated to providing you with an unparalleled 
              experience, where every treatment is a celebration of your unique beauty.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl mb-2 font-playfair">Prime Location</h3>
                  <p className="text-muted-foreground font-light">
                    Conveniently located in Harare's most prestigious neighborhood
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl mb-2 font-playfair">Passionate Care</h3>
                  <p className="text-muted-foreground font-light">
                    Every treatment is delivered with meticulous attention and genuine care
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl mb-2 font-playfair">Expert Artisans</h3>
                  <p className="text-muted-foreground font-light">
                    Trained professionals with years of experience in luxury beauty services
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative animate-scale-in">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-secondary overflow-hidden elegant-shadow">
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center p-12">
                  <div className="text-6xl md:text-7xl font-playfair text-primary mb-4">P's</div>
                  <div className="text-2xl tracking-widest text-muted-foreground">NAIL LOUNGE</div>
                  <div className="mt-8 text-sm tracking-wider text-muted-foreground">HARARE • ZIMBABWE</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
