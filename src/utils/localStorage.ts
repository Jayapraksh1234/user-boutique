/**
 * LocalStorage Service for persisting application state
 */

const STORAGE_KEYS = {
  CURRENT_STEP: 'userboutique_current_step',
  ORDER_DATA: 'userboutique_order_data',
  USER: 'userboutique_user',
  AUTH_TOKEN: 'userboutique_auth_token'
};

class LocalStorageService {
  // Current Step Management
  saveCurrentStep(step: string): void {
    try {
      localStorage.setItem(STORAGE_KEYS.CURRENT_STEP, step);
    } catch (error) {
      console.error('Failed to save current step:', error);
    }
  }

  getCurrentStep(): string | null {
    try {
      return localStorage.getItem(STORAGE_KEYS.CURRENT_STEP);
    } catch (error) {
      console.error('Failed to get current step:', error);
      return null;
    }
  }

  clearCurrentStep(): void {
    try {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_STEP);
    } catch (error) {
      console.error('Failed to clear current step:', error);
    }
  }

  // Order Data Management
  saveOrderData(orderData: any): void {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDER_DATA, JSON.stringify(orderData));
    } catch (error) {
      console.error('Failed to save order data:', error);
    }
  }

  getOrderData(): any | null {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.ORDER_DATA);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Failed to get order data:', error);
      return null;
    }
  }

  clearOrderData(): void {
    try {
      localStorage.removeItem(STORAGE_KEYS.ORDER_DATA);
    } catch (error) {
      console.error('Failed to clear order data:', error);
    }
  }

  // User Management
  saveUser(user: any): void {
    try {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } catch (error) {
      console.error('Failed to save user:', error);
    }
  }

  getUser(): any | null {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.USER);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Failed to get user:', error);
      return null;
    }
  }

  clearUser(): void {
    try {
      localStorage.removeItem(STORAGE_KEYS.USER);
    } catch (error) {
      console.error('Failed to clear user:', error);
    }
  }

  // Auth Token Management
  saveAuthToken(token: string): void {
    try {
      localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
    } catch (error) {
      console.error('Failed to save auth token:', error);
    }
  }

  getAuthToken(): string | null {
    try {
      return localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
    } catch (error) {
      console.error('Failed to get auth token:', error);
      return null;
    }
  }

  clearAuthToken(): void {
    try {
      localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
    } catch (error) {
      console.error('Failed to clear auth token:', error);
    }
  }

  // Clear all app data
  clearAll(): void {
    this.clearCurrentStep();
    this.clearOrderData();
    this.clearUser();
    this.clearAuthToken();
  }
}

// Export singleton instance
export default new LocalStorageService();
