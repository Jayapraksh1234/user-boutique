import React, { useState, useEffect } from 'react';
import MeasurementForm from './components/MeasurementForm';
import DesignSelection from './components/DesignSelection';
import TailorMatching from './components/TailorMatching';
import OrderSummary from './components/OrderSummary';
import LoginPage from './components/LoginPage';
import HomePage from './components/HomePage';
import UserDashboard from './components/UserDashboard';
import MongoDBTestPage from './components/MongoDBTestPage';
import AdminDashboard from './components/AdminDashboard';
import DataViewer from './components/DataViewer';
import { Toaster } from './components/ui/sonner';
import ApiService from './utils/api';
import LocalStorageService from './utils/localStorage';

interface UserData {
  id: string;
  email: string;
  name: string;
  phone?: string;
}

export default function App() {
  const [currentStep, setCurrentStep] = useState('home');
  const [user, setUser] = useState<UserData | null>(null);
  const [orderData, setOrderData] = useState({
    measurements: {},
    design: null,
    clothType: '',
    color: '',
    tailorId: null
  });

  // Check for existing session and restore state on app load
  useEffect(() => {
    restoreAppState();
  }, []);

  const restoreAppState = async () => {
    // Restore current step
    const savedStep = LocalStorageService.getCurrentStep();
    if (savedStep) {
      setCurrentStep(savedStep);
    }

    // Restore order data
    const savedOrderData = LocalStorageService.getOrderData();
    if (savedOrderData) {
      setOrderData(savedOrderData);
    }

    // Check for existing session
    try {
      const token = ApiService.getAuthToken();
      if (token) {
        // Try to get user profile to verify token is still valid
        const response = await ApiService.getUserProfile();
        if (response.profile) {
          setUser(response.profile);
        }
      }
    } catch (error: any) {
      console.log('Session check failed:', error.message);
      // Token is invalid, clear it
      ApiService.clearAuthToken();
    }
  };

  // Persist current step whenever it changes
  useEffect(() => {
    LocalStorageService.saveCurrentStep(currentStep);
  }, [currentStep]);

  // Persist order data whenever it changes
  useEffect(() => {
    LocalStorageService.saveOrderData(orderData);
  }, [orderData]);

  const updateOrderData = (key: string, value: any) => {
    setOrderData(prev => ({ ...prev, [key]: value }));
  };

  const handleLogin = (userData: UserData) => {
    setUser(userData);
    setCurrentStep('home');
  };

  const handleLogout = () => {
    ApiService.signout();
    setUser(null);
    setCurrentStep('home');
    setOrderData({ measurements: {}, design: null, clothType: '', color: '', tailorId: null });
    // Clear persisted state
    LocalStorageService.clearCurrentStep();
    LocalStorageService.clearOrderData();
    LocalStorageService.clearUser();
  };

  const handleViewDashboard = () => {
    setCurrentStep('dashboard');
  };

  const handleStartOrder = () => {
    if (!user) {
      setCurrentStep('login');
    } else {
      setCurrentStep('measurements');
    }
  };

  const renderContent = () => {
    // Show login page if user is not authenticated and trying to access protected routes
    const protectedRoutes = ['measurements', 'design', 'tailors', 'summary', 'dashboard', 'admin', 'data-viewer'];
    if (!user && (currentStep === 'login' || protectedRoutes.includes(currentStep))) {
      return <LoginPage onLogin={handleLogin} onBackToHome={() => setCurrentStep('home')} />;
    }

    switch (currentStep) {
      case 'data-viewer':
        return (
          <DataViewer
            onBack={() => setCurrentStep('home')}
          />
        );
      case 'admin':
        return (
          <AdminDashboard
            onBack={() => setCurrentStep('home')}
            user={user}
          />
        );
      case 'mongodb-test':
        return (
          <MongoDBTestPage
            onBack={() => setCurrentStep('home')}
          />
        );
      case 'dashboard':
        return (
          <UserDashboard
            onBack={() => setCurrentStep('home')}
            user={user}
          />
        );
      case 'measurements':
        return (
          <MeasurementForm
            onNext={(measurements) => {
              updateOrderData('measurements', measurements);
              setCurrentStep('design');
            }}
            onBack={() => setCurrentStep('home')}
            initialData={orderData.measurements}
          />
        );
      case 'design':
        return (
          <DesignSelection
            onNext={(designData) => {
              updateOrderData('design', designData.design);
              updateOrderData('clothType', designData.clothType);
              updateOrderData('color', designData.color);
              setCurrentStep('tailors');
            }}
            onBack={() => setCurrentStep('measurements')}
            measurementType={orderData.measurements?.measurementType}
            initialData={{
              design: orderData.design,
              clothType: orderData.clothType,
              color: orderData.color
            }}
          />
        );
      case 'tailors':
        return (
          <TailorMatching
            onNext={(tailorId) => {
              updateOrderData('tailorId', tailorId);
              setCurrentStep('summary');
            }}
            onBack={() => setCurrentStep('design')}
            measurements={orderData.measurements}
          />
        );
      case 'summary':
        return (
          <OrderSummary
            orderData={orderData}
            onBack={() => setCurrentStep('tailors')}
            onComplete={() => {
              // Order is already handled in OrderSummary component via API
              setCurrentStep('dashboard'); // Redirect to dashboard to see the new order
              setOrderData({ measurements: {}, design: null, clothType: '', color: '', tailorId: null });
              // Clear order data from localStorage after completion
              LocalStorageService.clearOrderData();
            }}
          />
        );
      default:
        return (
          <HomePage 
            onStartOrder={handleStartOrder} 
            user={user} 
            onLogout={handleLogout}
            onViewDashboard={user ? handleViewDashboard : undefined}
            onViewAnalytics={user ? () => setCurrentStep('admin') : undefined}
            onViewData={user ? () => setCurrentStep('data-viewer') : undefined}
            onMongoDBTest={user ? () => setCurrentStep('mongodb-test') : undefined}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {renderContent()}
      <Toaster />
    </div>
  );
}