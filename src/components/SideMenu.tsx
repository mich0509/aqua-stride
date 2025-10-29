import { useState, useEffect } from "react";
import { Home, Info, Package, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

interface SideMenuProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

const menuItems = [
  { id: "hero", label: "Home", icon: Home },
  { id: "about", label: "About", icon: Info },
  { id: "products", label: "Products", icon: Package },
  { id: "contact", label: "Contact Us", icon: Mail },
];

export const SideMenu = ({ activeSection, onNavigate }: SideMenuProps) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed left-8 top-1/2 -translate-y-1/2 z-50 transition-all duration-300",
        isScrolled ? "opacity-100" : "opacity-90"
      )}
    >
      <div className="flex flex-col gap-4 bg-card/80 backdrop-blur-lg rounded-2xl p-4 shadow-lg border border-border">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={cn(
                "group relative flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-300",
                isActive
                  ? "bg-gradient-primary text-primary-foreground shadow-glow"
                  : "bg-secondary text-secondary-foreground hover:bg-primary/10 hover:text-primary"
              )}
              aria-label={item.label}
            >
              <Icon className="w-5 h-5" />
              
              <span
                className={cn(
                  "absolute left-full ml-4 px-3 py-2 bg-card text-foreground rounded-lg shadow-md",
                  "opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200",
                  "whitespace-nowrap text-sm font-medium"
                )}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
