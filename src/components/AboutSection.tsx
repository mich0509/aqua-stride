import { Award, Zap, Shield, Heart } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: Award,
    title: "Premium Quality",
    description: "Certified by international water quality standards for excellence",
  },
  {
    icon: Zap,
    title: "4-in-1 Innovation",
    description: "Four filtration stages combined into one revolutionary unit",
  },
  {
    icon: Shield,
    title: "Advanced Protection",
    description: "Removes 99.9% of impurities, chemicals, and contaminants",
  },
  {
    icon: Heart,
    title: "Healthy Living",
    description: "Ensures pure, safe water for you and your family",
  },
];

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-gradient-section">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16 animate-slide-up">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Innovation in Every Drop
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            We've reimagined water filtration from the ground up. Our patented
            4-in-1 technology eliminates the need for multiple filters, saving
            space, time, and money while delivering superior water quality.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.title}
                className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in border-border bg-card"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center mb-4 shadow-md">
                  <Icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            );
          })}
        </div>

        <div className="mt-16 p-8 bg-card rounded-3xl shadow-md border border-border animate-fade-in">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Our Mission
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              At Water Filter Solutions, we believe everyone deserves access to
              clean, pure water without the complexity of traditional filtration
              systems. Our team of engineers and water quality experts spent years
              developing a solution that's both effective and effortless. The result
              is a filter that works smarter, not harder.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
