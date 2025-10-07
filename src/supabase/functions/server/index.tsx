import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import * as kv from './kv_store.tsx';

// --- Type Definitions ---

interface BusinessRegistrationBody {
  name: string;
  category: string;
  location: string;
  gst?: string;
  description?: string;
  phone?: string;
  email?: string;
  products?: any[]; // Consider defining a Product type
}

type AiContentType = 'product-description' | 'social-post' | 'marketing-campaign';

interface AiGenerateBody {
  type: AiContentType;
  prompt: string;
  context?: {
    [key: string]: any;
  };
}

const app = new Hono();

// Middleware
app.use('*', logger(console.log));
app.use('*', cors({
  origin: '*',
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
}));

// Health check
app.get('/make-server-592c9155/health', (c) => {
  return c.json({ status: 'ok', message: 'ArtisanConnect API is running' });
});

// Business registration endpoint
app.post('/make-server-592c9155/business/register', async (c) => {
  try {
    const body = await c.req.json<BusinessRegistrationBody>();
    const { name, category, location, gst, description, phone, email, products } = body;

    if (!name || !category || !location) {
      return c.json({ 
        success: false, 
        error: 'Missing required fields: name, category, location' 
      }, 400);
    }

    const businessId = `business_${Date.now()}`;
    const businessData = {
      id: businessId,
      name,
      category,
      location,
      gst: gst || '',
      description: description || '',
      phone: phone || '',
      email: email || '',
      products: products || [],
      createdAt: new Date().toISOString(),
      status: 'active'
    };

    await kv.set(businessId, businessData);
    
    const existingBusinesses = await kv.get('businesses_index') || [];
    const updatedBusinesses = [...existingBusinesses, businessId];
    await kv.set('businesses_index', updatedBusinesses);

    return c.json({ 
      success: true, 
      businessId, 
      message: 'Business registered successfully' 
    });
  } catch (error) {
    console.log('Error registering business:', error);
    return c.json({ 
      success: false, 
      error: `Failed to register business: ${error.message}` 
    }, 500);
  }
});

// Get business data
app.get('/make-server-592c9155/business/:businessId', async (c) => {
  try {
    const businessId = c.req.param('businessId');
    const businessData = await kv.get(businessId);
    
    if (!businessData) {
      return c.json({ success: false, error: 'Business not found' }, 404);
    }

    return c.json({ success: true, data: businessData });
  } catch (error) {
    console.log('Error fetching business:', error);
    return c.json({ 
      success: false, 
      error: `Failed to fetch business: ${error.message}` 
    }, 500);
  }
});

// Get all businesses
app.get('/make-server-592c9155/businesses', async (c) => {
  try {
    const businessIds = await kv.get('businesses_index') || [];
    const businesses = await kv.mget(businessIds);
    
    return c.json({ 
      success: true, 
      data: businesses.filter(b => b && b.status === 'active') 
    });
  } catch (error) {
    console.log('Error fetching businesses:', error);
    return c.json({ 
      success: false, 
      error: `Failed to fetch businesses: ${error.message}` 
    }, 500);
  }
});

// Add product to business
app.post('/make-server-592c9155/business/:businessId/products', async (c) => {
  try {
    const businessId = c.req.param('businessId');
    const productData = await c.req.json();
    
    const businessData = await kv.get(businessId);
    if (!businessData) {
      return c.json({ success: false, error: 'Business not found' }, 404);
    }

    const product = {
      id: `product_${Date.now()}`,
      ...productData,
      createdAt: new Date().toISOString()
    };

    businessData.products = businessData.products || [];
    businessData.products.push(product);
    
    await kv.set(businessId, businessData);

    return c.json({ success: true, product });
  } catch (error) {
    console.log('Error adding product:', error);
    return c.json({ 
      success: false, 
      error: `Failed to add product: ${error.message}` 
    }, 500);
  }
});

// Customer inquiry
app.post('/make-server-592c9155/inquiry', async (c) => {
  try {
    const inquiryData = await c.req.json();
    const inquiryId = `inquiry_${Date.now()}`;
    
    const inquiry = {
      id: inquiryId,
      ...inquiryData,
      createdAt: new Date().toISOString(),
      status: 'new'
    };

    await kv.set(inquiryId, inquiry);
    
    const existingInquiries = await kv.get('inquiries_index') || [];
    const updatedInquiries = [...existingInquiries, inquiryId];
    await kv.set('inquiries_index', updatedInquiries);

    return c.json({ success: true, inquiryId });
  } catch (error) {
    console.log('Error creating inquiry:', error);
    return c.json({ 
      success: false, 
      error: `Failed to create inquiry: ${error.message}` 
    }, 500);
  }
});

const aiContentGenerators: Record<AiContentType, (context: any) => string> = {
  'product-description': (context) => 
    `Beautiful handcrafted ${context?.productName || 'item'} made with traditional techniques and premium materials. Each piece is unique and carefully crafted by skilled artisans, perfect for discerning customers who appreciate quality and authenticity.`,
  'social-post': (context) => 
    `🌟 Discover authentic handmade treasures! 🌟\n\nOur ${context?.productName || 'products'} combine traditional craftsmanship with modern appeal. Each piece tells a story of skill, passion, and cultural heritage.\n\n✨ Handcrafted with love\n✨ Premium quality materials\n✨ Supporting local artisans\n\n#Handmade #LocalArtisan #AuthenticCrafts #SupportLocal`,
  'marketing-campaign': (context) => 
    `Limited Time Offer: ${context?.campaignName || 'Special Sale'}\n\nDiscover our exclusive collection of handcrafted items, now with special pricing!\n\n🎯 20% OFF on orders above ₹1000\n🚚 Free delivery within 5km\n💎 Premium quality guaranteed\n\nOffer valid until ${new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString()}\n\nDon't miss out on authentic craftsmanship at unbeatable prices!`,
};

// AI content generation
app.post('/make-server-592c9155/ai/generate', async (c) => {
  try {
    const { type, context } = await c.req.json<AiGenerateBody>();

    const generator = aiContentGenerators[type];
    
    if (!generator) {
      return c.json({
        success: false,
        error: `Invalid AI content type: ${type}`
      }, 400);
    }

    const generatedContent = generator(context);

    return c.json({ 
      success: true, 
      content: generatedContent,
      type,
      generatedAt: new Date().toISOString()
    });
  } catch (error) {
    console.log('Error generating AI content:', error);
    return c.json({ 
      success: false, 
      error: `Failed to generate content: ${error.message}` 
    }, 500);
  }
});

// Analytics endpoint
app.get('/make-server-592c9155/business/:businessId/analytics', async (c) => {
  try {
    const businessId = c.req.param('businessId');
    
    // Mock analytics data
    const analytics = {
      totalRevenue: 94920,
      totalOrders: 88,
      newCustomers: 23,
      averageRating: 4.8,
      salesTrend: [
        { date: '2024-01-01', sales: 1200, orders: 8 },
        { date: '2024-01-02', sales: 1900, orders: 12 },
        { date: '2024-01-03', sales: 800, orders: 5 },
        { date: '2024-01-04', sales: 2400, orders: 15 },
        { date: '2024-01-05', sales: 3200, orders: 20 },
        { date: '2024-01-06', sales: 2800, orders: 18 },
        { date: '2024-01-07', sales: 1600, orders: 10 }
      ],
      topProducts: [
        { name: 'Ceramic Tea Set', sales: 24, revenue: 21600 },
        { name: 'Silver Earrings', sales: 18, revenue: 44982 },
        { name: 'Cotton Fabric', sales: 15, revenue: 6750 }
      ],
      customerDemographics: {
        ageGroups: [
          { range: '18-25', count: 12 },
          { range: '26-35', count: 28 },
          { range: '36-45', count: 35 },
          { range: '46-55', count: 20 },
          { range: '55+', count: 8 }
        ],
        locations: [
          { area: 'Connaught Place', percentage: 32 },
          { area: 'Karol Bagh', percentage: 24 },
          { area: 'Lajpat Nagar', percentage: 18 }
        ]
      }
    };

    return c.json({ success: true, data: analytics });
  } catch (error) {
    console.log('Error fetching analytics:', error);
    return c.json({ 
      success: false, 
      error: `Failed to fetch analytics: ${error.message}` 
    }, 500);
  }
});

// Catch all for undefined routes
app.all('*', (c) => {
  return c.json({ 
    success: false, 
    error: 'Route not found' 
  }, 404);
});

// Error handler
app.onError((err, c) => {
  console.log('Unhandled error:', err);
  return c.json({
    success: false,
    error: 'Internal server error'
  }, 500);
});

Deno.serve(app.fetch);