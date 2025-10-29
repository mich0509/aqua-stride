import { Check, Filter, Sparkles, Droplet, Wind } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const filtrationStages = [
  {
    icon: Filter,
    title: "Sediment Filtration",
    description: "Removes dirt, rust, and large particles",
    color: "text-blue-500",
  },
  {
    icon: Sparkles,
    title: "Carbon Block",
    description: "Eliminates chlorine, odors, and chemicals",
    color: "text-cyan-500",
  },
  {
    icon: Droplet,
    title: "Reverse Osmosis",
    description: "Filters out heavy metals and microorganisms",
    color: "text-primary",
  },
  {
    icon: Wind,
    title: "Mineral Enhancement",
    description: "Adds essential minerals for taste and health",
    color: "text-accent",
  },
];

const benefits = [
  "Single filter replaces 4 traditional stages",
  "Saves up to 60% on maintenance costs",
  "Compact design fits anywhere",
  "Easy installation in under 30 minutes",
  "Long-lasting filter life (12 months)",
  "NSF/ANSI certified for safety",
];

export const ProductsSection = () => {
  return (
    <section id="products" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16 animate-slide-up">
          <Badge className="mb-4 bg-gradient-primary text-primary-foreground">
            Featured Product
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            The Ultimate 4-in-1 Filter
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            One filter. Four stages. Infinite purity. Experience water filtration
            evolved.
          </p>
        </div>

        {/* Filtration Process */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {filtrationStages.map((stage, index) => {
            const Icon = stage.icon;
            return (
              <Card
                key={stage.title}
                className="p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in border-border bg-card"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative inline-flex items-center justify-center w-16 h-16 mb-4">
                  <div className="absolute inset-0 bg-gradient-primary rounded-full opacity-20 animate-pulse" />
                  <Icon className={`w-8 h-8 ${stage.color} relative z-10`} />
                </div>
                <div className="text-sm font-bold text-primary mb-2">
                  Stage {index + 1}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {stage.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {stage.description}
                </p>
              </Card>
            );
          })}
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6 animate-fade-in">
            <h3 className="text-3xl font-bold text-foreground">
              Why Choose Our Filter?
            </h3>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 animate-slide-up"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <div className="flex-shrink-0 w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center mt-0.5">
                    <Check className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <p className="text-foreground leading-relaxed">{benefit}</p>
                </div>
              ))}
            </div>
          </div>

          <Card className="p-8 bg-gradient-section border-border shadow-lg animate-fade-in">
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-primary rounded-2xl shadow-glow">
                <Filter className="w-10 h-10 text-primary-foreground" />
              </div>
              <h4 className="text-2xl font-bold text-foreground">
                Premium Filter System
              </h4>
              <p className="text-muted-foreground">
                Advanced 4-in-1 filtration technology for the purest water
              </p>
              <div className="pt-4">
                <div className="text-4xl font-bold text-primary mb-2">$299</div>
                <p className="text-sm text-muted-foreground">
                  One-time purchase • Free shipping
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
