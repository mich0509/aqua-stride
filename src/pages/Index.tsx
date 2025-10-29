import { useState, useEffect } from "react";
import { SideMenu } from "@/components/SideMenu";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ProductsSection } from "@/components/ProductsSection";
import { ContactSection } from "@/components/ContactSection";

const Index = () => {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.5,
        rootMargin: "-100px",
      }
    );

    const sections = ["hero", "about", "products", "contact"];
    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative">
      <SideMenu activeSection={activeSection} onNavigate={handleNavigate} />
      
      <main>
        <HeroSection />
        <AboutSection />
        <ProductsSection />
        <ContactSection />
        
        {/* Footer */}
        <footer className="py-8 bg-foreground text-background">
          <div className="container mx-auto px-6 text-center">
            <p className="text-sm">
              © 2025 Water Filter Solutions. All rights reserved.
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Index;
