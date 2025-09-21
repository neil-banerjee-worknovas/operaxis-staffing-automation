import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";

export default function Header() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: "For Employers", href: "/employers" },
    { name: "For Candidates", href: "/candidates" },
    { name: "Services", href: "/services" },
    { name: "Career Advisory", href: "/career-advisory" },
    { name: "Case Studies", href: "/case-studies" },
    { name: "Jobs", href: "/jobs" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-40">
      <nav className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" data-testid="logo-link">
            <motion.div 
              className="flex items-center space-x-2 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-navy to-teal rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">W</span>
              </div>
              <span className="font-sora font-bold text-xl text-navy">WorkNovas</span>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link key={item.name} href={item.href}>
                <motion.span
                  className={`transition-colors cursor-pointer ${
                    location === item.href
                      ? "text-primary font-medium"
                      : "text-foreground hover:text-primary"
                  }`}
                  whileHover={{ y: -2 }}
                  data-testid={`nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {item.name}
                </motion.span>
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <Button 
              variant="outline" 
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
              data-testid="button-strategy-call"
            >
              Book Strategy Call
            </Button>
            <Link href="/career-advisory">
              <Button 
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                data-testid="button-career-advisory"
              >
                Career Advisory
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" data-testid="mobile-menu-button">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open mobile menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col space-y-4 mt-8">
                {navigation.map((item) => (
                  <Link key={item.name} href={item.href}>
                    <motion.a
                      className={`block py-2 px-4 rounded-md transition-colors ${
                        location === item.href
                          ? "bg-primary text-primary-foreground"
                          : "text-foreground hover:bg-muted"
                      }`}
                      onClick={() => setIsOpen(false)}
                      whileHover={{ x: 4 }}
                      data-testid={`mobile-nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {item.name}
                    </motion.a>
                  </Link>
                ))}
                <div className="pt-4 space-y-2">
                  <Button 
                    variant="outline" 
                    className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90"
                    data-testid="mobile-button-strategy-call"
                  >
                    Book Strategy Call
                  </Button>
                  <Button 
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                    data-testid="mobile-button-career-advisory"
                  >
                    <Link href="/career-advisory">Career Advisory</Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
