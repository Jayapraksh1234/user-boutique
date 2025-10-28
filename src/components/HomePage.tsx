import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Scissors, Users, Clock, Shield, ChevronRight, Ruler, Palette, Upload, LogOut, User, Brain, Target, TrendingUp, Zap, History, Database, BarChart3, HardDrive } from 'lucide-react';
import MLShowcase from './MLShowcase';
import ServerStatusBadge from './ServerStatusBadge';

interface UserData {
  id: string;
  email: string;
  name: string;
  phone?: string;
}

interface HomePageProps {
  onStartOrder: () => void;
  user: UserData | null;
  onLogout: () => void;
  onViewDashboard?: () => void;
  onViewAnalytics?: () => void;
  onViewData?: () => void;
  onMongoDBTest?: () => void;
}

export default function HomePage({ 
  onStartOrder, 
  user, 
  onLogout,
  onViewDashboard,
  onViewAnalytics,
  onViewData,
  onMongoDBTest
}: HomePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Scissors className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold">User Boutique</h1>
            </div>
            <div className="flex items-center space-x-4">
              {user && (
                <>
                  <ServerStatusBadge />
                  <Badge variant="outline" className="gap-2">
                    <User className="h-4 w-4" />
                    {user.name}
                  </Badge>
                  {onViewDashboard && (
                    <Button variant="outline" onClick={onViewDashboard} className="gap-2">
                      <History className="h-4 w-4" />
                      Dashboard
                    </Button>
                  )}
                  {onViewAnalytics && (
                    <Button variant="outline" onClick={onViewAnalytics} className="gap-2">
                      <BarChart3 className="h-4 w-4" />
                      Analytics
                    </Button>
                  )}
                  {onViewData && (
                    <Button variant="outline" onClick={onViewData} className="gap-2">
                      <Database className="h-4 w-4" />
                      Data
                    </Button>
                  )}
                  {onMongoDBTest && (
                    <Button variant="outline" onClick={onMongoDBTest} className="gap-2">
                      <HardDrive className="h-4 w-4" />
                      MongoDB Test
                    </Button>
                  )}
                  <Button variant="ghost" onClick={onLogout} className="gap-2">
                    <LogOut className="h-4 w-4" />
                    Logout
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Your Perfect Fit, <span className="text-primary">Custom Made</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Experience the luxury of custom-tailored clothing with AI-powered measurements, 
            curated designs, and expert tailors - all at your fingertips.
          </p>
          <Button onClick={onStartOrder} size="lg" className="gap-2">
            Start Your Custom Order
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* ML Showcase */}
      <MLShowcase />

      {/* Features */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="p-6">
            <Ruler className="h-12 w-12 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Precise Measurements</h3>
            <p className="text-muted-foreground">
              AI-powered measurement validation ensures your garments fit perfectly every time.
            </p>
          </Card>

          <Card className="p-6">
            <Palette className="h-12 w-12 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Custom Designs</h3>
            <p className="text-muted-foreground">
              Choose from curated designs or upload your own. Complete control over fabric and color.
            </p>
          </Card>

          <Card className="p-6">
            <Users className="h-12 w-12 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Expert Tailors</h3>
            <p className="text-muted-foreground">
              Get matched with the perfect tailor based on your requirements and their expertise.
            </p>
          </Card>
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
              1
            </div>
            <h3 className="font-semibold mb-2">Enter Measurements</h3>
            <p className="text-sm text-muted-foreground">
              Provide your body measurements with our easy-to-follow guide
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
              2
            </div>
            <h3 className="font-semibold mb-2">Choose Design</h3>
            <p className="text-sm text-muted-foreground">
              Select from our designs or upload your own custom design
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
              3
            </div>
            <h3 className="font-semibold mb-2">Get Matched</h3>
            <p className="text-sm text-muted-foreground">
              Our AI finds the perfect tailor for your requirements
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
              4
            </div>
            <h3 className="font-semibold mb-2">Receive & Enjoy</h3>
            <p className="text-sm text-muted-foreground">
              Get your perfectly tailored garment delivered to your door
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t mt-16">
        <div className="container mx-auto px-4 py-8">
          <p className="text-center text-muted-foreground">
            © 2025 User Boutique. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
