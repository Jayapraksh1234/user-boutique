import React, { useState, useEffect } from 'react';
import { Badge } from './ui/badge';
import { Database, Wifi, WifiOff } from 'lucide-react';
import ApiService from '../utils/api';

export default function ServerStatusBadge() {
  const [isOnline, setIsOnline] = useState(true);
  const [isChecking, setIsChecking] = useState(false);

  useEffect(() => {
    checkServerStatus();
    const interval = setInterval(checkServerStatus, 30000); // Check every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const checkServerStatus = async () => {
    setIsChecking(true);
    try {
      await ApiService.checkHealth();
      setIsOnline(true);
    } catch (error) {
      setIsOnline(false);
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <Badge variant={isOnline ? "default" : "destructive"} className="gap-2">
      {isOnline ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
      {isOnline ? 'Server Online' : 'Server Offline'}
    </Badge>
  );
}
