import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Shield, Database, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Landing = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-6">
              <Sparkles className="h-4 w-4" />
              <span>Powered by Web3 & GenAI</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Decentralized Synthetic
              <br />
              <span className="text-primary">Data Marketplace</span>
            </h1>

            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Generate, validate, and exchange synthetic datasets securely using Web3 technology and
              AI-powered verification.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/generate">
                <Button variant="hero" size="lg" className="gap-2">
                  Generate Dataset
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/marketplace">
                <Button variant="outline" size="lg">
                  Explore Requests
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="border-border hover:shadow-lg transition-all">
              <CardContent className="pt-6">
                <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">AI-Powered Generation</h3>
                <p className="text-sm text-muted-foreground">
                  Generate high-quality synthetic datasets instantly using advanced GenAI models tailored
                  to your specifications.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-all">
              <CardContent className="pt-6">
                <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Verified Quality</h3>
                <p className="text-sm text-muted-foreground">
                  Every dataset is verified through LLM-based validation, ensuring fidelity, realism, and
                  matching quality metrics.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-all">
              <CardContent className="pt-6">
                <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4">
                  <Database className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Decentralized Exchange</h3>
                <p className="text-sm text-muted-foreground">
                  Buy and sell datasets securely on a trustless marketplace powered by blockchain smart
                  contracts.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Landing;
