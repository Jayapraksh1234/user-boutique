import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Brain, Target, TrendingUp, Zap } from 'lucide-react';

export default function MLShowcase() {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Analysis',
      description: 'Our machine learning models analyze your measurements for perfect recommendations'
    },
    {
      icon: Target,
      title: 'Smart Matching',
      description: 'Get matched with tailors whose expertise perfectly aligns with your needs'
    },
    {
      icon: TrendingUp,
      title: 'Price Prediction',
      description: 'ML-based price estimation ensures fair and transparent pricing'
    },
    {
      icon: Zap,
      title: 'Instant Validation',
      description: 'Real-time measurement validation catches errors before they become issues'
    }
  ];

  return (
    <section className="container mx-auto px-4 py-16 bg-primary/5 rounded-lg my-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">Powered by Machine Learning</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Our platform uses advanced ML models to provide intelligent recommendations, 
          accurate pricing, and seamless tailor matching for the perfect custom-fit experience.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature) => (
          <Card key={feature.title} className="border-primary/20">
            <CardHeader>
              <feature.icon className="h-10 w-10 text-primary mb-2" />
              <CardTitle className="text-lg">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
