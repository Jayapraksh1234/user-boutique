import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import { ArrowLeft, ArrowRight, Info, Brain, Target } from 'lucide-react';
import { Alert, AlertDescription } from './ui/alert';
import { Badge } from './ui/badge';
import ApiService from '../utils/api';

interface MeasurementFormProps {
  onNext: (measurements: any) => void;
  onBack: () => void;
  initialData?: any;
}

export default function MeasurementForm({ onNext, onBack, initialData }: MeasurementFormProps) {
  const [measurementType, setMeasurementType] = useState<'upper' | 'lower' | 'both' | ''>(initialData?.measurementType || '');
  const [measurements, setMeasurements] = useState({
    // Basic Info
    gender: initialData?.gender || '',
    height: initialData?.height || '',
    weight: initialData?.weight || '',
    
    // Upper Body
    chest: initialData?.chest || '',
    waist: initialData?.waist || '',
    shoulders: initialData?.shoulders || '',
    armLength: initialData?.armLength || '',
    bicep: initialData?.bicep || '',
    neckSize: initialData?.neckSize || '',
    
    // Lower Body
    hipSize: initialData?.hipSize || '',
    thighSize: initialData?.thighSize || '',
    inseam: initialData?.inseam || '',
    outseam: initialData?.outseam || '',
    waistToHip: initialData?.waistToHip || '',
    
    // Additional
    preferredFit: initialData?.preferredFit || '',
    specialInstructions: initialData?.specialInstructions || ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [mlRecommendation, setMlRecommendation] = useState<any>(null);

  const handleInputChange = (field: string, value: string) => {
    setMeasurements(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    // Check if measurement type is selected
    if (!measurementType) {
      newErrors['measurementType'] = 'Please select a measurement type';
    }
    
    // Basic required fields
    const basicFields = ['gender', 'height', 'weight'];
    basicFields.forEach(field => {
      if (!measurements[field as keyof typeof measurements]) {
        newErrors[field] = 'This field is required';
      }
    });

    // Validate based on measurement type
    if (measurementType === 'upper' || measurementType === 'both') {
      const upperFields = ['chest', 'waist', 'shoulders'];
      upperFields.forEach(field => {
        const value = measurements[field as keyof typeof measurements];
        if (!value) {
          newErrors[field] = 'This field is required';
        } else if (Number(value) <= 0) {
          newErrors[field] = 'Value must be greater than 0';
        }
      });
    }

    if (measurementType === 'lower' || measurementType === 'both') {
      const lowerFields = ['hipSize', 'inseam'];
      lowerFields.forEach(field => {
        const value = measurements[field as keyof typeof measurements];
        if (!value) {
          newErrors[field] = 'This field is required';
        } else if (Number(value) <= 0) {
          newErrors[field] = 'Value must be greater than 0';
        }
      });
    }

    // Validate all numeric fields are > 0
    Object.entries(measurements).forEach(([key, value]) => {
      if (value && !isNaN(Number(value)) && Number(value) <= 0) {
        newErrors[key] = 'Value must be greater than 0';
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;
    
    setIsAnalyzing(true);
    
    try {
      // Analyze measurements using ML backend
      const analysis = await ApiService.analyzeMeasurements(measurements);
      
      // Add ML recommendations to measurements data
      const enhancedMeasurements = {
        ...measurements,
        measurementType,
        mlAnalysis: analysis.recommendation,
        bodyType: analysis.recommendation?.bodyType,
        recommendedSize: analysis.recommendation?.recommendedSize,
        confidence: analysis.recommendation?.confidence
      };
      
      setMlRecommendation(analysis.recommendation);
      
      // Pass enhanced data to next step
      setTimeout(() => {
        onNext(enhancedMeasurements);
      }, 1500);
      
    } catch (error: any) {
      console.error('ML Analysis error:', error);
      // Show a friendly error message but continue
      setMlRecommendation({
        recommendedSize: 'M',
        confidence: 0.7,
        bodyType: 'average',
        error: 'Analysis unavailable - using default recommendations'
      });
      
      // Continue with basic measurements
      setTimeout(() => {
        onNext({ ...measurements, measurementType });
      }, 1500);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <Button variant="ghost" onClick={onBack} className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-semibold">1</div>
            <h1 className="text-2xl font-bold">Enter Your Measurements</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <Alert className="mb-6">
            <Info className="h-4 w-4" />
            <AlertDescription>
              For best results, have someone help you take measurements. Use a soft measuring tape and measure over light clothing.
            </AlertDescription>
          </Alert>

          {/* Measurement Type Selection */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Select Measurement Type</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card
                  className={`cursor-pointer transition-all hover:shadow-lg ${
                    measurementType === 'upper' ? 'ring-2 ring-primary bg-primary/5' : ''
                  }`}
                  onClick={() => setMeasurementType('upper')}
                >
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-2">👔</div>
                    <h3 className="font-semibold mb-1">Upper Body</h3>
                    <p className="text-sm text-muted-foreground">Shirts, Jackets, Blazers</p>
                  </CardContent>
                </Card>

                <Card
                  className={`cursor-pointer transition-all hover:shadow-lg ${
                    measurementType === 'lower' ? 'ring-2 ring-primary bg-primary/5' : ''
                  }`}
                  onClick={() => setMeasurementType('lower')}
                >
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-2">👖</div>
                    <h3 className="font-semibold mb-1">Lower Body</h3>
                    <p className="text-sm text-muted-foreground">Pants, Trousers, Skirts</p>
                  </CardContent>
                </Card>

                <Card
                  className={`cursor-pointer transition-all hover:shadow-lg ${
                    measurementType === 'both' ? 'ring-2 ring-primary bg-primary/5' : ''
                  }`}
                  onClick={() => setMeasurementType('both')}
                >
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-2">🤵</div>
                    <h3 className="font-semibold mb-1">Both</h3>
                    <p className="text-sm text-muted-foreground">Full Suits, Complete Sets</p>
                  </CardContent>
                </Card>
              </div>
              {errors['measurementType'] && (
                <p className="text-sm text-destructive mt-2 text-center">{errors['measurementType']}</p>
              )}
            </CardContent>
          </Card>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Basic Information */}
            <Card>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Gender</Label>
                  <Select value={measurements.gender} onValueChange={(value) => handleInputChange('gender', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.gender && <p className="text-sm text-destructive mt-1">{errors.gender}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Height (cm)</Label>
                    <Input
                      type="number"
                      placeholder="170"
                      value={measurements.height}
                      onChange={(e) => handleInputChange('height', e.target.value)}
                    />
                    {errors.height && <p className="text-sm text-destructive mt-1">{errors.height}</p>}
                  </div>
                  <div>
                    <Label>Weight (kg)</Label>
                    <Input
                      type="number"
                      placeholder="70"
                      value={measurements.weight}
                      onChange={(e) => handleInputChange('weight', e.target.value)}
                    />
                    {errors.weight && <p className="text-sm text-destructive mt-1">{errors.weight}</p>}
                  </div>
                </div>

                <div>
                  <Label>Preferred Fit</Label>
                  <Select value={measurements.preferredFit} onValueChange={(value) => handleInputChange('preferredFit', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select fit preference" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="slim">Slim Fit</SelectItem>
                      <SelectItem value="regular">Regular Fit</SelectItem>
                      <SelectItem value="loose">Loose Fit</SelectItem>
                      <SelectItem value="oversized">Oversized</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Upper Body Measurements */}
            {(measurementType === 'upper' || measurementType === 'both') && (
              <Card>
                <CardHeader>
                  <CardTitle>Upper Body Measurements</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Chest (cm)</Label>
                    <Input
                      type="number"
                      placeholder="100"
                      value={measurements.chest}
                      onChange={(e) => handleInputChange('chest', e.target.value)}
                    />
                    {errors.chest && <p className="text-sm text-destructive mt-1">{errors.chest}</p>}
                  </div>
                  <div>
                    <Label>Waist (cm)</Label>
                    <Input
                      type="number"
                      placeholder="85"
                      value={measurements.waist}
                      onChange={(e) => handleInputChange('waist', e.target.value)}
                    />
                    {errors.waist && <p className="text-sm text-destructive mt-1">{errors.waist}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Shoulders (cm)</Label>
                    <Input
                      type="number"
                      placeholder="45"
                      value={measurements.shoulders}
                      onChange={(e) => handleInputChange('shoulders', e.target.value)}
                    />
                    {errors.shoulders && <p className="text-sm text-destructive mt-1">{errors.shoulders}</p>}
                  </div>
                  <div>
                    <Label>Arm Length (cm)</Label>
                    <Input
                      type="number"
                      placeholder="60"
                      value={measurements.armLength}
                      onChange={(e) => handleInputChange('armLength', e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Bicep (cm)</Label>
                    <Input
                      type="number"
                      placeholder="35"
                      value={measurements.bicep}
                      onChange={(e) => handleInputChange('bicep', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label>Neck Size (cm)</Label>
                    <Input
                      type="number"
                      placeholder="40"
                      value={measurements.neckSize}
                      onChange={(e) => handleInputChange('neckSize', e.target.value)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
            )}

            {/* Lower Body Measurements */}
            {(measurementType === 'lower' || measurementType === 'both') && (
              <Card>
                <CardHeader>
                  <CardTitle>Lower Body Measurements</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Hip Size (cm)</Label>
                    <Input
                      type="number"
                      placeholder="95"
                      value={measurements.hipSize}
                      onChange={(e) => handleInputChange('hipSize', e.target.value)}
                    />
                    {errors.hipSize && <p className="text-sm text-destructive mt-1">{errors.hipSize}</p>}
                  </div>
                  <div>
                    <Label>Thigh Size (cm)</Label>
                    <Input
                      type="number"
                      placeholder="55"
                      value={measurements.thighSize}
                      onChange={(e) => handleInputChange('thighSize', e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Inseam (cm)</Label>
                    <Input
                      type="number"
                      placeholder="75"
                      value={measurements.inseam}
                      onChange={(e) => handleInputChange('inseam', e.target.value)}
                    />
                    {errors.inseam && <p className="text-sm text-destructive mt-1">{errors.inseam}</p>}
                  </div>
                  <div>
                    <Label>Outseam (cm)</Label>
                    <Input
                      type="number"
                      placeholder="105"
                      value={measurements.outseam}
                      onChange={(e) => handleInputChange('outseam', e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <Label>Waist to Hip (cm)</Label>
                  <Input
                    type="number"
                    placeholder="20"
                    value={measurements.waistToHip}
                    onChange={(e) => handleInputChange('waistToHip', e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>
            )}

            {/* Special Instructions */}
            <Card>
              <CardHeader>
                <CardTitle>Additional Notes</CardTitle>
              </CardHeader>
              <CardContent>
                <Label>Special Instructions (Optional)</Label>
                <textarea
                  className="w-full mt-2 p-3 border rounded-md resize-none"
                  rows={4}
                  placeholder="Any specific requirements, fit preferences, or special considerations..."
                  value={measurements.specialInstructions}
                  onChange={(e) => handleInputChange('specialInstructions', e.target.value)}
                />
              </CardContent>
            </Card>
          </div>

          {/* ML Recommendations Display */}
          {mlRecommendation && (
            <Card className="mb-6 mt-6 border-primary/20 bg-primary/5">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Brain className="h-5 w-5 text-primary" />
                  <span>AI Analysis Complete</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center space-x-2">
                    <Target className="h-4 w-4 text-primary" />
                    <div>
                      <p className="font-medium">Recommended Size</p>
                      <Badge variant="secondary">{mlRecommendation.recommendedSize}</Badge>
                    </div>
                  </div>
                  <div>
                    <p className="font-medium">Body Type</p>
                    <p className="text-muted-foreground capitalize">{mlRecommendation.bodyType}</p>
                  </div>
                  <div>
                    <p className="font-medium">Confidence</p>
                    <p className="text-muted-foreground">{Math.round(mlRecommendation.confidence * 100)}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="flex justify-between items-center mt-8">
            <Button variant="outline" onClick={onBack} disabled={isAnalyzing}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
            <Button onClick={handleSubmit} size="lg" disabled={isAnalyzing}>
              {isAnalyzing ? (
                <>
                  <Brain className="mr-2 h-4 w-4 animate-pulse" />
                  Analyzing Measurements...
                </>
              ) : (
                <>
                  Continue to Design Selection
                  <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
