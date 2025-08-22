"use client";

import { Button, Card } from "@/components/ui/";
import { ArrowRight, Heart, Shield, TrendingUp, Users } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function LandingPage() {
  const router = useRouter();

  const handleGetStarted = () => {
    router.push("/setup");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-background">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <nav className="flex items-center justify-between">
          <Link href={"/"}>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-heading font-bold text-xl text-foreground">
                Zariah
              </span>
            </div>
          </Link>
          <Button
            variant="outline"
            size="sm"
            className="font-body bg-transparent"
            onClick={() => toast("Feature Under Development")}
          >
            Sign In
          </Button>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-12 md:py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="font-heading font-bold text-4xl md:text-6xl lg:text-7xl text-foreground mb-6 leading-tight">
            Manage Your <span className="text-primary">Zakat</span> with Grace
          </h1>
          <p className="font-body text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Track your charitable giving with elegance and purpose. A premium
            experience designed to honor your commitment to giving.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button
              onClick={handleGetStarted}
              size="lg"
              className="font-body font-medium px-8 py-3 text-base group"
            >
              Start Your Journey
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="font-body font-medium px-8 py-3 text-base bg-transparent"
              onClick={() =>
                router.push(
                  "https://en.wikipedia.org/wiki/Zakat#:~:text=Zakat%20is%20the%20Arabic%20word,prayer%20(salat)%20in%20importance."
                )
              }
            >
              Learn More
            </Button>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <Card className="p-6 text-center border-0 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">
                Smart Tracking
              </h3>
              <p className="font-body text-muted-foreground text-sm leading-relaxed">
                Effortlessly monitor your zakat contributions and remaining
                obligations with intelligent insights.
              </p>
            </Card>

            <Card className="p-6 text-center border-0 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">
                Secure & Private
              </h3>
              <p className="font-body text-muted-foreground text-sm leading-relaxed">
                Your charitable giving data stays private and secure with local
                storage and premium protection.
              </p>
            </Card>

            <Card className="p-6 text-center border-0 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">
                Community Impact
              </h3>
              <p className="font-body text-muted-foreground text-sm leading-relaxed">
                Join thousands making a difference through organized and mindful
                charitable giving.
              </p>
            </Card>
          </div>

          {/* Stats Section */}
          <div className="bg-card rounded-2xl p-8 md:p-12 mb-16">
            <h2 className="font-heading font-bold text-2xl md:text-3xl mb-8 text-center">
              Trusted by the Community
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="font-heading font-bold text-3xl md:text-4xl text-primary mb-2">
                  10K+
                </div>
                <div className="font-body text-sm text-muted-foreground">
                  Active Users
                </div>
              </div>
              <div className="text-center">
                <div className="font-heading font-bold text-3xl md:text-4xl text-primary mb-2">
                  $2M+
                </div>
                <div className="font-body text-sm text-muted-foreground">
                  Zakat Tracked
                </div>
              </div>
              <div className="text-center">
                <div className="font-heading font-bold text-3xl md:text-4xl text-primary mb-2">
                  50+
                </div>
                <div className="font-body text-sm text-muted-foreground">
                  Countries
                </div>
              </div>
              <div className="text-center">
                <div className="font-heading font-bold text-3xl md:text-4xl text-primary mb-2">
                  99.9%
                </div>
                <div className="font-body text-sm text-muted-foreground">
                  Uptime
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <h2 className="font-heading font-bold text-2xl md:text-3xl mb-4">
              Ready to Transform Your Giving?
            </h2>
            <p className="font-body text-muted-foreground mb-8 max-w-xl mx-auto">
              Join thousands who have already simplified their zakat management
              with our premium platform.
            </p>
            <Button
              onClick={handleGetStarted}
              size="lg"
              className="font-body font-medium px-8 py-3 text-base group"
            >
              Get Started Today
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 border-t border-border mt-16">
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-6 h-6 bg-primary rounded-md flex items-center justify-center">
              <Heart className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-heading font-semibold text-foreground">
              Zariah
            </span>
          </div>
          <p className="font-body text-sm text-muted-foreground">
            © 2025 Zariah. Designed with respect for your values.
          </p>
        </div>
      </footer>
    </div>
  );
}
