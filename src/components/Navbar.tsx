import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Database } from "lucide-react";

const Navbar = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
              <Database className="h-6 w-6 text-primary" />
            </div>
            <span className="text-lg font-semibold text-foreground">SynthData</span>
          </Link>

          <div className="flex items-center gap-8">
            <div className="hidden md:flex items-center gap-6">
              <Link
                to="/"
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  isActive("/") ? "text-primary" : "text-muted-foreground"
                }`}
              >
                Home
              </Link>
              <Link
                to="/generate"
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  isActive("/generate") ? "text-primary" : "text-muted-foreground"
                }`}
              >
                Generate
              </Link>
              <Link
                to="/marketplace"
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  isActive("/marketplace") ? "text-primary" : "text-muted-foreground"
                }`}
              >
                Marketplace
              </Link>
              <Link
                to="/seller"
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  isActive("/seller") ? "text-primary" : "text-muted-foreground"
                }`}
              >
                Seller Dashboard
              </Link>
            </div>

            <Button variant="outline" size="sm">
              Connect Wallet
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
