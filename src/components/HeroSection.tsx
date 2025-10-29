import { Button } from "@/components/ui/button";
import { Droplets } from "lucide-react";
import heroImage from "@/assets/water-filter-hero.jpg";

export const HeroSection = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center bg-gradient-hero relative overflow-hidden"
    >
      {/* Animated background ripples */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-primary/5 rounded-full animate-ripple" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent/5 rounded-full animate-ripple animation-delay-1000" />
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-full text-secondary-foreground text-sm font-medium">
              <Droplets className="w-4 h-4 text-primary" />
              <span>Revolutionary 4-in-1 Technology</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold text-foreground leading-tight">
              Pure Water.
              <br />
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Simplified.
              </span>
            </h1>

            <p className="text-xl text-muted-foreground leading-relaxed max-w-xl">
              Experience the future of water filtration. Our innovative 4-in-1 filter
              combines four essential filtration stages into one advanced unit,
              delivering crystal-clear, pure water for your home.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                className="bg-gradient-primary text-primary-foreground hover:shadow-glow transition-all duration-300 px-8"
                onClick={() => scrollToSection("products")}
              >
                Discover Our Technology
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary/10"
                onClick={() => scrollToSection("contact")}
              >
                Get in Touch
              </Button>
            </div>
          </div>

          {/* Product Image */}
          <div className="relative animate-fade-in animation-delay-300">
            <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-3xl animate-pulse" />
            <img
              src={heroImage}
              alt="Advanced 4-in-1 Water Filter System"
              className="relative rounded-3xl shadow-lg w-full animate-float"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
