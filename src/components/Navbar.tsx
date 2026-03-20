import { Link, useLocation } from "react-router-dom";
import { Shield, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Shield className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-display text-xl font-bold">GigShield</span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/" className={`text-sm font-medium transition-colors ${isActive("/") ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}>Home</Link>
          <Link to="/onboarding" className={`text-sm font-medium transition-colors ${isActive("/onboarding") ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}>Get Covered</Link>
          <Link to="/dashboard" className={`text-sm font-medium transition-colors ${isActive("/dashboard") ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}>Dashboard</Link>
          <Link to="/admin" className={`text-sm font-medium transition-colors ${isActive("/admin") ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}>Admin</Link>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Link to="/onboarding">
            <Button size="sm">Get Started</Button>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-border px-6 py-4 flex flex-col gap-3">
          <Link to="/" className="text-sm font-medium" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/onboarding" className="text-sm font-medium" onClick={() => setIsOpen(false)}>Get Covered</Link>
          <Link to="/dashboard" className="text-sm font-medium" onClick={() => setIsOpen(false)}>Dashboard</Link>
          <Link to="/admin" className="text-sm font-medium" onClick={() => setIsOpen(false)}>Admin</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
