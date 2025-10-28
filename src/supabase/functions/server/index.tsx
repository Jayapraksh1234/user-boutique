import { Hono } from 'npm:hono@4.7.9';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'npm:@supabase/supabase-js@2';
import * as kv from './kv_store.tsx';

// Initialize Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
);

const app = new Hono();

// Middleware
app.use('*', cors());
app.use('*', logger(console.log));

// Health check
app.get('/make-server-ae62df55/health', (c) => {
  return c.json({ 
    status: 'OK', 
    service: 'User Boutique API',
    timestamp: new Date().toISOString() 
  });
});

// Authentication routes
app.post('/make-server-ae62df55/auth/signup', async (c) => {
  try {
    const { email, password, name, phone } = await c.req.json();
    
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name, phone },
      email_confirm: true
    });

    if (error) {
      console.log('Signup error:', error.message);
      return c.json({ error: error.message }, 400);
    }

    // Store additional user info in KV store
    await kv.set(`user_profile:${data.user.id}`, {
      id: data.user.id,
      email: data.user.email,
      name,
      phone,
      createdAt: new Date().toISOString()
    });

    return c.json({ 
      message: 'User created successfully',
      user: { id: data.user.id, email: data.user.email, name, phone }
    });
  } catch (error: any) {
    console.log('Signup error:', error.message);
    return c.json({ error: 'Registration failed' }, 500);
  }
});

app.post('/make-server-ae62df55/auth/signin', async (c) => {
  try {
    const { email, password } = await c.req.json();
    
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      console.log('Signin error:', error.message);
      return c.json({ error: 'Invalid credentials' }, 401);
    }

    // Get user profile from KV store
    const userProfile = await kv.get(`user_profile:${data.user.id}`);
    
    return c.json({ 
      session: data.session,
      user: userProfile || { id: data.user.id, email: data.user.email }
    });
  } catch (error: any) {
    console.log('Signin error:', error.message);
    return c.json({ error: 'Authentication failed' }, 500);
  }
});

// Protected route helper
async function requireAuth(c: any) {
  const accessToken = c.req.header('Authorization')?.split(' ')[1];
  
  if (!accessToken || accessToken === Deno.env.get('SUPABASE_ANON_KEY')) {
    return null;
  }
  
  const { data: { user }, error } = await supabase.auth.getUser(accessToken);
  if (!user?.id) {
    return null;
  }
  
  return user;
}

// User profile routes
app.get('/make-server-ae62df55/profile', async (c) => {
  const user = await requireAuth(c);
  if (!user) {
    return c.json({ error: 'Unauthorized' }, 401);
  }

  try {
    const profile = await kv.get(`user_profile:${user.id}`);
    return c.json({ profile });
  } catch (error: any) {
    console.log('Profile fetch error:', error.message);
    return c.json({ error: 'Failed to fetch profile' }, 500);
  }
});

// Measurements analysis
app.post('/make-server-ae62df55/measurements/analyze', async (c) => {
  const user = await requireAuth(c);
  if (!user) {
    return c.json({ error: 'Unauthorized' }, 401);
  }

  try {
    const { measurements } = await c.req.json();
    const { chest, waist, height, weight, gender, preferredFit } = measurements;
    
    // AI-powered size recommendation logic
    let sizeScore = 0;
    if (gender === 'male') {
      if (chest < 90) sizeScore = 1;
      else if (chest < 100) sizeScore = 2;
      else if (chest < 110) sizeScore = 3;
      else sizeScore = 4;
    } else {
      if (chest < 85) sizeScore = 1;
      else if (chest < 95) sizeScore = 2;
      else if (chest < 105) sizeScore = 3;
      else sizeScore = 4;
    }

    const fitAdjustment = { 'slim': -0.5, 'regular': 0, 'loose': 0.5, 'oversized': 1 };
    sizeScore += fitAdjustment[preferredFit as keyof typeof fitAdjustment] || 0;
    
    const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
    const recommendedSize = sizes[Math.max(0, Math.min(sizes.length - 1, Math.round(sizeScore)))];
    const bmi = weight / ((height / 100) ** 2);
    
    const analysis = {
      recommendedSize,
      confidence: 0.92,
      bodyType: bmi < 18.5 ? 'slim' : bmi > 25 ? 'heavy' : 'average',
      measurements: {
        adjustedChest: chest + (preferredFit === 'slim' ? -2 : preferredFit === 'loose' ? 3 : 0),
        adjustedWaist: waist + (preferredFit === 'slim' ? -2 : preferredFit === 'loose' ? 3 : 0)
      }
    };

    // Store measurements for user
    await kv.set(`measurements:${user.id}:latest`, {
      ...measurements,
      analysis,
      createdAt: new Date().toISOString()
    });

    return c.json({ recommendation: analysis });
  } catch (error: any) {
    console.log('Measurement analysis error:', error.message);
    return c.json({ error: 'Analysis failed' }, 500);
  }
});

// Tailor matching
app.post('/make-server-ae62df55/tailors/match', async (c) => {
  const user = await requireAuth(c);
  if (!user) {
    return c.json({ error: 'Unauthorized' }, 401);
  }

  try {
    const { measurements, designData, location } = await c.req.json();
    
    // Mock tailors data with AI matching scores
    const tailors = [
      {
        id: '1',
        name: 'Master Rajesh Kumar',
        rating: 4.9,
        reviews: 847,
        location: 'Mumbai',
        experience: 15,
        specialties: ['Formal Wear', 'Ethnic Wear', 'Suits'],
        price: '₹800-1200',
        deliveryTime: '7-10 days',
        languages: ['Hindi', 'English', 'Gujarati'],
        avatar: 'http.//images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&face',
        description: 'Specialist in premium formal and ethnic wear with 15+ years of experience.',
        achievements: ['Best Tailor Award 2023', '1000+ Happy Customers'],
        matchScore: 95,
        estimatedPrice: { final: 1000, breakdown: { base: 800, complexity: 100, experience: 100 } },
        estimatedDelivery: 8,
        qualityPrediction: { expectedQuality: 'Excellent', score: 92 },
        availabilityScore: 85
      },
      {
        id: '2',
        name: 'Priya Sharma',
        rating: 4.8,
        reviews: 623,
        location: 'Delhi',
        experience: 12,
        specialties: ['Ladies Wear', 'Blouses', 'Designer Outfits'],
        price: '₹600-1000',
        deliveryTime: '8-12 days',
        languages: ['Hindi', 'English', 'Punjabi'],
        avatar: 'http.//images.unsplash.com/photo-1494790108755-2616c819-2006?w=150&h=150&fit=crop&face',
        description: 'Expert in ladies clothing and contemporary designs.',
        achievements: ['Featured Designer', '800+ Projects'],
        matchScore: 88,
        estimatedPrice: { final: 800, breakdown: { base: 650, complexity: 75, experience: 75 } },
        estimatedDelivery: 10,
        qualityPrediction: { expectedQuality: 'Good', score: 85 },
        availabilityScore: 90
      },
      {
        id: '3',
        name: 'Ahmed Hassan',
        rating: 4.7,
        reviews: 456,
        location: 'Bangalore',
        experience: 10,
        specialties: ['Casual Wear', 'Western Outfits', 'Alterations'],
        price: '₹500-900',
        deliveryTime: '10-14 days',
        languages: ['English', 'Hindi', 'Urdu'],
        avatar: 'http.//images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&face',
        description: 'Modern tailor specializing in contemporary and casual wear.',
        achievements: ['Rising Star 2023', '500+ Projects'],
        matchScore: 82,
        estimatedPrice: { final: 700, breakdown: { base: 550, complexity: 75, experience: 75 } },
        estimatedDelivery: 12,
        qualityPrediction: { expectedQuality: 'Good', score: 78 },
        availabilityScore: 95
      }
    ];

    return c.json({
      tailors,
      totalFound: tailors.length,
      recommendation: tailors[0]
    });
  } catch (error: any) {
    console.log('Tailor matching error:', error.message);
    return c.json({ error: 'Tailor matching failed' }, 500);
  }
});

// Order management
app.post('/make-server-ae62df55/orders', async (c) => {
  const user = await requireAuth(c);
  if (!user) {
    return c.json({ error: 'Unauthorized' }, 401);
  }

  try {
    const orderData = await c.req.json();
    const orderId = `order_${user.id}_${Date.now()}`;
    
    const order = {
      id: orderId,
      userId: user.id,
      ...orderData,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      pricing: { final: 950 },
      estimatedDelivery: 8
    };

    await kv.set(`order:${orderId}`, order);
    
    // Add to user's order list
    const userOrders = await kv.get(`user_orders:${user.id}`) || [];
    userOrders.push(orderId);
    await kv.set(`user_orders:${user.id}`, userOrders);

    return c.json({
      message: 'Order created successfully',
      order
    });
  } catch (error: any) {
    console.log('Order creation error:', error.message);
    return c.json({ error: 'Order creation failed' }, 500);
  }
});

app.get('/make-server-ae62df55/orders', async (c) => {
  const user = await requireAuth(c);
  if (!user) {
    return c.json({ error: 'Unauthorized' }, 401);
  }

  try {
    const userOrderIds = await kv.get(`user_orders:${user.id}`) || [];
    const orders = [];
    
    for (const orderId of userOrderIds) {
      const order = await kv.get(`order:${orderId}`);
      if (order) {
        orders.push(order);
      }
    }

    return c.json({ orders });
  } catch (error: any) {
    console.log('Orders fetch error:', error.message);
    return c.json({ error: 'Failed to fetch orders' }, 500);
  }
});

Deno.serve(app.fetch);