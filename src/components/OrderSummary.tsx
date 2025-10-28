import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import ApiService from '../utils/api';

interface OrderSummaryProps {
  orderData: any;
  onBack: () => void;
  onComplete: () => void;
}

export default function OrderSummary({ orderData, onBack, onComplete }: OrderSummaryProps) {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleConfirmOrder = async () => {
    setIsProcessing(true);
    try {
      await ApiService.createOrder(orderData);
      setTimeout(() => {
        onComplete();
      }, 1500);
    } catch (error) {
      console.error('Order creation failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <Button variant="ghost" onClick={onBack} className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-semibold">4</div>
            <h1 className="text-2xl font-bold">Order Summary</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Review Your Order</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Measurements</h3>
                <p className="text-sm text-muted-foreground">
                  {orderData.measurements?.measurementType === 'upper' && 'Upper Body Measurements'}
                  {orderData.measurements?.measurementType === 'lower' && 'Lower Body Measurements'}
                  {orderData.measurements?.measurementType === 'both' && 'Full Body Measurements'}
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Design</h3>
                <p className="text-sm text-muted-foreground">{orderData.design?.name || 'Custom Design'}</p>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Fabric & Color</h3>
                <p className="text-sm text-muted-foreground capitalize">{orderData.clothType} - {orderData.color}</p>
              </div>

              <div className="flex justify-between items-center mt-8">
                <Button variant="outline" onClick={onBack}>
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
                <Button onClick={handleConfirmOrder} size="lg" disabled={isProcessing}>
                  {isProcessing ? 'Processing...' : (
                    <>
                      <CheckCircle2 className="mr-2 h-4 w-4" />
                      Confirm Order
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
