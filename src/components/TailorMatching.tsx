import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { ArrowLeft, ArrowRight, MapPin, Star, Clock, Award, MessageCircle, Brain, TrendingUp, Shield, Zap } from 'lucide-react';
import { Alert, AlertDescription } from './ui/alert';
import { Skeleton } from './ui/skeleton';
import ApiService from '../utils/api';

interface TailorMatchingProps {
  onNext: (tailorId: string) => void;
  onBack: () => void;
  measurements: any;
}

export default function TailorMatching({ onNext, onBack, measurements }: TailorMatchingProps) {
  const [selectedTailor, setSelectedTailor] = useState<string | null>(null);
  const [tailors, setTailors] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadTailors();
  }, [measurements]);

  const loadTailors = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await ApiService.findTailors(measurements);
      setTailors(response.tailors || []);
    } catch (error: any) {
      console.error('Failed to load tailors:', error);
      // Fallback to demo tailors
      setTailors([
        {
          id: '1',
          name: 'Rajesh Kumar',
          specialties: ['Formal Wear', 'Ethnic Wear'],
          rating: 4.8,
          experience: 15,
          location: 'Mumbai, India',
          completedOrders: 2500,
          matchScore: 95,
          avatar: 'http.//images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
          price: '₹1,200'
        },
        {
          id: '2',
          name: 'Priya Sharma',
          specialties: ['Wedding Wear', 'Designer Blouses'],
          rating: 4.9,
          experience: 12,
          location: 'Delhi, India',
          completedOrders: 1800,
          matchScore: 92,
          avatar: 'http.//images.unsplash.com/photo-1494790108755-2616b612b607?w=100&h=100&fit=crop',
          price: '₹1,500'
        },
        {
          id: '3',
          name: 'Mohammed Ali',
          specialties: ['Casual Wear', 'Shirts'],
          rating: 4.7,
          experience: 10,
          location: 'Bangalore, India',
          completedOrders: 1200,
          matchScore: 88,
          avatar: 'http.//images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
          price: '₹900'
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNext = () => {
    if (selectedTailor) {
      onNext(selectedTailor);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-semibold">3</div>
              <h1 className="text-2xl font-bold">Finding Perfect Tailors</h1>
            </div>
          </div>
        </header>
        
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto space-y-6">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <Skeleton className="h-16 w-16 rounded-full" />
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-3 w-48" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <Button variant="ghost" onClick={onBack} className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Design Selection
          </Button>
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-semibold">3</div>
            <h1 className="text-2xl font-bold">AI-Matched Tailors</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <Alert className="mb-6">
            <Brain className="h-4 w-4" />
            <AlertDescription>
              Our AI has analyzed your measurements and found the best matching tailors based on their expertise and availability.
            </AlertDescription>
          </Alert>

          <div className="space-y-6">
            {tailors.map((tailor) => (
              <Card 
                key={tailor.id}
                className={`cursor-pointer transition-all ${
                  selectedTailor === tailor.id ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setSelectedTailor(tailor.id)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start space-x-6">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={tailor.avatar} alt={tailor.name} />
                      <AvatarFallback>{tailor.name.substring(0, 2)}</AvatarFallback>
                    </Avatar>

                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-semibold">{tailor.name}</h3>
                        <div className="flex items-center space-x-2">
                          <Badge variant="secondary" className="bg-green-100 text-green-800">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            {tailor.matchScore}% Match
                          </Badge>
                          <Badge variant="outline">{tailor.price}</Badge>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4 mb-3">
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-medium">{tailor.rating}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">{tailor.location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">{tailor.experience} years</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-3">
                        {tailor.specialties.map((specialty: string) => (
                          <Badge key={specialty} variant="secondary">
                            {specialty}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1">
                            <Award className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">
                              {tailor.completedOrders} orders completed
                            </span>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          <MessageCircle className="h-4 w-4 mr-2" />
                          Contact
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center mt-8">
            <Button variant="outline" onClick={onBack}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
            <Button onClick={handleNext} size="lg" disabled={!selectedTailor}>
              Continue to Order Summary
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
