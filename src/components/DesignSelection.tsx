import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ArrowLeft, ArrowRight, Upload, Star, Info } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Alert, AlertDescription } from './ui/alert';

interface DesignSelectionProps {
  onNext: (data: { design: any; clothType: string; color: string }) => void;
  onBack: () => void;
  measurementType?: 'upper' | 'lower' | 'both';
  initialData?: {
    design: any;
    clothType: string;
    color: string;
  };
}

export default function DesignSelection({ onNext, onBack, measurementType = 'both', initialData }: DesignSelectionProps) {
  const [selectedDesign, setSelectedDesign] = useState<any>(initialData?.design || null);
  const [selectedClothType, setSelectedClothType] = useState(initialData?.clothType || '');
  const [selectedColor, setSelectedColor] = useState(initialData?.color || '');
  const [uploadedDesign, setUploadedDesign] = useState<File | null>(null);

  const allDesigns = {
    upper: [
      {
        id: 1,
        name: 'Classic Formal Shirt',
        category: 'Formal',
        bodyType: 'upper',
        rating: 4.8,
        image: 'http.//images.unsplash.com/photo-1621072156002-e2fccdc0b176?w=300&h=300&fit=crop',
        description: 'Timeless formal shirt perfect for business meetings'
      },
      {
        id: 2,
        name: 'Casual Cotton Kurta',
        category: 'Ethnic',
        bodyType: 'upper',
        rating: 4.7,
        image: 'http.//images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=300&fit=crop',
        description: 'Comfortable cotton kurta for everyday wear'
      },
      {
        id: 3,
        name: 'Designer Blazer',
        category: 'Formal',
        bodyType: 'upper',
        rating: 4.9,
        image: 'http.//images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
        description: 'Stylish blazer for special occasions'
      },
      {
        id: 4,
        name: 'Traditional Saree Blouse',
        category: 'Ethnic',
        bodyType: 'upper',
        rating: 4.6,
        image: 'http.//images.unsplash.com/photo-1583391733956-6c78276477e2?w=300&h=300&fit=crop',
        description: 'Perfect blouse for traditional sarees'
      },
      {
        id: 5,
        name: 'Casual T-Shirt',
        category: 'Casual',
        bodyType: 'upper',
        rating: 4.5,
        image: 'http.//images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop',
        description: 'Comfortable everyday wear'
      },
      {
        id: 6,
        name: 'Polo Shirt',
        category: 'Casual',
        bodyType: 'upper',
        rating: 4.7,
        image: 'http.//images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=300&h=300&fit=crop',
        description: 'Smart casual polo for any occasion'
      }
    ],
    lower: [
      {
        id: 7,
        name: 'Formal Trousers',
        category: 'Formal',
        bodyType: 'lower',
        rating: 4.8,
        image: 'http.//images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=300&h=300&fit=crop',
        description: 'Professional formal trousers'
      },
      {
        id: 8,
        name: 'Denim Jeans',
        category: 'Casual',
        bodyType: 'lower',
        rating: 4.6,
        image: 'http.//images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=300&fit=crop',
        description: 'Classic denim jeans'
      },
      {
        id: 9,
        name: 'Chino Pants',
        category: 'Smart Casual',
        bodyType: 'lower',
        rating: 4.7,
        image: 'http.//images.unsplash.com/photo-1473966968600-fa801b869a1a?w=300&h=300&fit=crop',
        description: 'Versatile chino pants'
      },
      {
        id: 10,
        name: 'Traditional Dhoti',
        category: 'Ethnic',
        bodyType: 'lower',
        rating: 4.5,
        image: 'http.//images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=300&h=300&fit=crop',
        description: 'Traditional Indian dhoti'
      },
      {
        id: 11,
        name: 'Long Skirt',
        category: 'Ethnic',
        bodyType: 'lower',
        rating: 4.6,
        image: 'http.//images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=300&h=300&fit=crop',
        description: 'Elegant long skirt'
      },
      {
        id: 12,
        name: 'Cargo Pants',
        category: 'Casual',
        bodyType: 'lower',
        rating: 4.4,
        image: 'http.//images.unsplash.com/photo-1506629082955-511b1aa562c8?w=300&h=300&fit=crop',
        description: 'Practical cargo pants'
      }
    ],
    both: [
      {
        id: 13,
        name: 'Business Suit',
        category: 'Formal',
        bodyType: 'both',
        rating: 4.9,
        image: 'http.//images.unsplash.com/photo-1594938291221-94f18cbb5660?w=300&h=300&fit=crop',
        description: 'Complete formal business suit'
      },
      {
        id: 14,
        name: 'Traditional Sherwani Set',
        category: 'Ethnic',
        bodyType: 'both',
        rating: 4.8,
        image: 'http.//images.unsplash.com/photo-1605766513756-e3e9492d97a6?w=300&h=300&fit=crop',
        description: 'Complete sherwani with churidar'
      },
      {
        id: 15,
        name: 'Casual Tracksuit',
        category: 'Sportswear',
        bodyType: 'both',
        rating: 4.5,
        image: 'http.//images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&h=300&fit=crop',
        description: 'Comfortable tracksuit set'
      },
      {
        id: 16,
        name: 'Tuxedo Set',
        category: 'Formal',
        bodyType: 'both',
        rating: 4.9,
        image: 'http.//images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=300&h=300&fit=crop',
        description: 'Classic formal tuxedo'
      },
      {
        id: 17,
        name: 'Traditional Kurta Pajama',
        category: 'Ethnic',
        bodyType: 'both',
        rating: 4.7,
        image: 'http.//images.unsplash.com/photo-1622105104374-c2d00c36c8df?w=300&h=300&fit=crop',
        description: 'Complete kurta pajama set'
      },
      {
        id: 18,
        name: 'Casual Outfit Set',
        category: 'Casual',
        bodyType: 'both',
        rating: 4.6,
        image: 'http.//images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=300&h=300&fit=crop',
        description: 'Coordinated casual outfit'
      }
    ]
  };

  // Filter designs based on measurement type
  const getFilteredDesigns = () => {
    if (measurementType === 'upper') {
      return allDesigns.upper;
    } else if (measurementType === 'lower') {
      return allDesigns.lower;
    } else {
      return allDesigns.both;
    }
  };

  const popularDesigns = getFilteredDesigns();

  const clothTypes = [
    { id: 'cotton', name: 'Cotton', description: 'Breathable and comfortable' },
    { id: 'silk', name: 'Silk', description: 'Luxurious and elegant' },
    { id: 'linen', name: 'Linen', description: 'Light and airy' },
    { id: 'wool', name: 'Wool', description: 'Warm and durable' }
  ];

  const colors = [
    { id: 'white', name: 'White', hex: '#FFFFFF' },
    { id: 'black', name: 'Black', hex: '#000000' },
    { id: 'navy', name: 'Navy Blue', hex: '#001F3F' },
    { id: 'gray', name: 'Gray', hex: '#808080' },
    { id: 'cream', name: 'Cream', hex: '#F5F5DC' },
    { id: 'blue', name: 'Light Blue', hex: '#87CEEB' }
  ];

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedDesign(file);
      setSelectedDesign({
        id: 'custom',
        name: 'Custom Design',
        category: 'Custom',
        image: URL.createObjectURL(file),
        description: 'Your uploaded design'
      });
    }
  };

  const handleNext = () => {
    if (selectedDesign && selectedClothType && selectedColor) {
      onNext({
        design: selectedDesign,
        clothType: selectedClothType,
        color: selectedColor
      });
    }
  };

  const isComplete = selectedDesign && selectedClothType && selectedColor;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <Button variant="ghost" onClick={onBack} className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Measurements
          </Button>
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-semibold">2</div>
            <h1 className="text-2xl font-bold">Choose Your Design</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Show measurement type info */}
          <Alert className="mb-6">
            <Info className="h-4 w-4" />
            <AlertDescription>
              {measurementType === 'upper' && 'Showing upper body clothing designs (Shirts, Jackets, Blazers)'}
              {measurementType === 'lower' && 'Showing lower body clothing designs (Pants, Trousers, Skirts)'}
              {measurementType === 'both' && 'Showing complete outfit designs (Suits, Full Sets)'}
            </AlertDescription>
          </Alert>

          <Tabs defaultValue="popular" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="popular">Popular Designs</TabsTrigger>
              <TabsTrigger value="upload">Upload Custom Design</TabsTrigger>
            </TabsList>

            <TabsContent value="popular" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {popularDesigns.map((design) => (
                  <Card 
                    key={design.id}
                    className={`cursor-pointer transition-all ${
                      selectedDesign?.id === design.id ? 'ring-2 ring-primary' : ''
                    }`}
                    onClick={() => setSelectedDesign(design)}
                  >
                    <CardContent className="p-4">
                      <ImageWithFallback
                        src={design.image}
                        alt={design.name}
                        className="w-full h-48 object-cover rounded-md mb-4"
                      />
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="secondary">{design.category}</Badge>
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm">{design.rating}</span>
                        </div>
                      </div>
                      <h3 className="font-semibold mb-1">{design.name}</h3>
                      <p className="text-sm text-muted-foreground">{design.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="upload" className="mt-6">
              <Card className="max-w-md mx-auto">
                <CardHeader>
                  <CardTitle>Upload Your Design</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
                    <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground mb-4">
                      Upload your design image (PNG, JPG, or PDF)
                    </p>
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="design-upload"
                    />
                    <Button asChild>
                      <label htmlFor="design-upload" className="cursor-pointer">
                        Choose File
                      </label>
                    </Button>
                  </div>
                  {uploadedDesign && (
                    <div className="mt-4 text-sm text-muted-foreground">
                      Selected: {uploadedDesign.name}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Cloth Type Selection */}
          <div className="mt-8">
            <h2 className="text-xl font-semibold mb-4">Select Fabric Type</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {clothTypes.map((cloth) => (
                <Card
                  key={cloth.id}
                  className={`cursor-pointer transition-all ${
                    selectedClothType === cloth.id ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => setSelectedClothType(cloth.id)}
                >
                  <CardContent className="p-4 text-center">
                    <h3 className="font-semibold mb-1">{cloth.name}</h3>
                    <p className="text-sm text-muted-foreground">{cloth.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Color Selection */}
          <div className="mt-8">
            <h2 className="text-xl font-semibold mb-4">Select Color</h2>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
              {colors.map((color) => (
                <Card
                  key={color.id}
                  className={`cursor-pointer transition-all ${
                    selectedColor === color.id ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => setSelectedColor(color.id)}
                >
                  <CardContent className="p-4 text-center">
                    <div
                      className="w-16 h-16 rounded-full mx-auto mb-2 border-2 border-muted-foreground/20"
                      style={{ backgroundColor: color.hex }}
                    />
                    <p className="text-sm font-medium">{color.name}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center mt-8">
            <Button variant="outline" onClick={onBack}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
            <Button onClick={handleNext} size="lg" disabled={!isComplete}>
              Continue to Tailor Matching
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
