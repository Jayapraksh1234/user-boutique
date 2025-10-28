import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ArrowLeft } from 'lucide-react';

interface DataViewerProps {
  onBack: () => void;
}

export default function DataViewer({ onBack }: DataViewerProps) {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Data Viewer</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Database data viewer...</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
