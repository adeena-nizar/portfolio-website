import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Terminal } from "lucide-react";

interface NavItem {
  name: string;
  href: string;
  isRoute: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { name: "About", href: "#about", isRoute: false },
  { name: "Learning", href: "#learning", isRoute: false },
  { name: "Education", href: "#education", isRoute: false },
  { name: "Skills", href: "/skills", isRoute: true },
  { name: "Certifications", href: "/certifications", isRoute: true },
  { name: "Workshops", href: "/workshops", isRoute: true },
  { name: "Contact", href: "#contact", isRoute: false },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [location, setLocation] = useLocation();
  const isHome = location === "/";

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      if (!isHome) return;
      const hashLinks = NAV_ITEMS.filter(i => !i.isRoute).map(i => i.href);
      const scrollPosition = window.scrollY + 200;
      for (let i = hashLinks.length - 1; i >= 0; i--) {
        const el = document.querySelector(hashLinks[i]) as HTMLElement | null;
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(hashLinks[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  const handleHashClick = (href: string) => {
    setIsMobileMenuOpen(false);
    if (isHome) {
      const el = document.querySelector(href);
      el?.scrollIntoView({ behavior: "smooth" });
    } else {
      setLocation("/");
      setTimeout(() => {
        const el = document.querySelector(href);
        el?.scrollIntoView({ behavior: "smooth" });
      }, 500);
    }
  };

  const isActive = (item: NavItem) => {
    if (item.isRoute) return location === item.href;
    return isHome && activeSection === item.href;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/60 backdrop-blur-xl border-b border-white/5 py-3 shadow-2xl shadow-black/40"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group cursor-pointer">
          <Terminal className="w-6 h-6 text-primary group-hover:text-secondary transition-colors" />
          <span
            className="font-mono font-bold text-lg tracking-tight group-hover:[filter:drop-shadow(0_0_8px_#00d4ff)] transition-all"
          >
            AN<span className="text-primary">_</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) =>
            item.isRoute ? (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-primary relative py-1 ${
                  isActive(item) ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {item.name}
                {isActive(item) && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-full" />
                )}
              </Link>
            ) : (
              <button
                key={item.name}
                onClick={() => handleHashClick(item.href)}
                className={`text-sm font-medium transition-colors hover:text-primary relative py-1 ${
                  isActive(item) ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {item.name}
                {isActive(item) && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-full" />
                )}
              </button>
            )
          )}
        </nav>

        <button
          className="md:hidden text-muted-foreground hover:text-foreground transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          data-testid="button-mobile-menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-background/95 backdrop-blur-xl border-b border-border shadow-xl md:hidden flex flex-col py-4 px-6 gap-1">
          {NAV_ITEMS.map((item) =>
            item.isRoute ? (
              <Link
                key={item.name}
                href={item.href}
                className={`text-base font-medium py-3 border-b border-border/50 flex items-center justify-between ${
                  isActive(item) ? "text-primary" : "text-foreground"
                }`}
              >
                {item.name}
                <span className="text-xs font-mono text-muted-foreground">page →</span>
              </Link>
            ) : (
              <button
                key={item.name}
                onClick={() => handleHashClick(item.href)}
                className="text-base font-medium text-foreground py-3 border-b border-border/50 text-left"
              >
                {item.name}
              </button>
            )
          )}
        </div>
      )}
    </header>
  );
}
