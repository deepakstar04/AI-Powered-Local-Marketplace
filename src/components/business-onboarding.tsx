import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Upload, MapPin, Store, Sparkles, CheckCircle, Plus, X } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  aiTags: string[];
}

export function BusinessOnboarding() {
  const [step, setStep] = useState(1);
  const [businessData, setBusinessData] = useState({
    name: '',
    category: '',
    location: '',
    gst: '',
    description: '',
    phone: '',
    email: ''
  });
  const [products, setProducts] = useState<Product[]>([]);
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    image: ''
  });

  const categories = [
    'Handicrafts',
    'Food & Beverages',
    'Clothing & Textiles',
    'Jewelry & Accessories',
    'Home Decor',
    'Art & Paintings',
    'Services - Beauty',
    'Services - Repair',
    'Services - Professional'
  ];

  const handleBusinessSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessData.name || !businessData.category || !businessData.location) {
      toast.error('Please fill in all required fields');
      return;
    }
    setStep(2);
    toast.success('Business profile created successfully!');
  };

  const generateAIDescription = (productName: string, category: string) => {
    const descriptions = {
      'Handicrafts': `Beautiful handcrafted ${productName.toLowerCase()} made with traditional techniques and premium materials. Each piece is unique and carefully crafted by skilled artisans.`,
      'Food & Beverages': `Fresh and delicious ${productName.toLowerCase()} prepared with authentic recipes and high-quality ingredients. Perfect for food lovers seeking authentic local flavors.`,
      'Clothing & Textiles': `Stylish and comfortable ${productName.toLowerCase()} made from quality fabrics. Combines traditional craftsmanship with modern design sensibilities.`,
      'Jewelry & Accessories': `Elegant ${productName.toLowerCase()} crafted with attention to detail. Perfect for adding a touch of sophistication to any outfit.`,
      'Home Decor': `Beautiful ${productName.toLowerCase()} that adds charm and character to any living space. Combines functionality with aesthetic appeal.`
    };
    return descriptions[category as keyof typeof descriptions] || `High-quality ${productName.toLowerCase()} perfect for discerning customers.`;
  };

  const generateAITags = (productName: string, category: string) => {
    const baseTags = ['handmade', 'local', 'artisan', 'quality', 'authentic'];
    const categoryTags = {
      'Handicrafts': ['traditional', 'craft', 'unique', 'heritage'],
      'Food & Beverages': ['fresh', 'organic', 'homemade', 'delicious'],
      'Clothing & Textiles': ['fashion', 'comfortable', 'stylish', 'textile'],
      'Jewelry & Accessories': ['elegant', 'accessories', 'fashion', 'premium'],
      'Home Decor': ['decorative', 'interior', 'aesthetic', 'functional']
    };
    
    return [...baseTags, ...(categoryTags[category as keyof typeof categoryTags] || [])];
  };

  const addProduct = () => {
    if (!newProduct.name || !newProduct.price || !newProduct.category) {
      toast.error('Please fill in all product details');
      return;
    }

    const aiDescription = generateAIDescription(newProduct.name, newProduct.category);
    const aiTags = generateAITags(newProduct.name, newProduct.category);

    const product: Product = {
      id: Date.now().toString(),
      name: newProduct.name,
      description: newProduct.description || aiDescription,
      price: parseFloat(newProduct.price),
      category: newProduct.category,
      image: newProduct.image || `https://images.unsplash.com/400x300/?${newProduct.category.toLowerCase()}`,
      aiTags
    };

    setProducts([...products, product]);
    setNewProduct({ name: '', description: '', price: '', category: '', image: '' });
    toast.success('Product added with AI-generated content!');
  };

  const removeProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const completeOnboarding = () => {
    toast.success('🎉 Business onboarding completed! Your store is now live.');
    setStep(3);
  };

  if (step === 3) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <CardTitle className="text-2xl">Welcome to ArtisanConnect!</CardTitle>
          <CardDescription>
            Your business profile is now live and ready to attract customers
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h3 className="font-semibold text-green-800 mb-2">What happens next?</h3>
            <ul className="space-y-2 text-green-700">
              <li>• Your products are now visible to local customers</li>
              <li>• AI will start analyzing customer behavior for insights</li>
              <li>• You'll receive notifications when customers show interest</li>
              <li>• Marketing campaigns will be automatically optimized</li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-blue-600">{products.length}</div>
              <div className="text-sm text-blue-800">Products Listed</div>
            </div>
            <div className="bg-purple-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-purple-600">100%</div>
              <div className="text-sm text-purple-800">AI Optimized</div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Progress Bar */}
      <div className="flex items-center justify-center space-x-4 mb-8">
        <div className={`flex items-center space-x-2 ${step >= 1 ? 'text-blue-600' : 'text-gray-400'}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-300'}`}>
            {step > 1 ? <CheckCircle className="w-4 h-4" /> : '1'}
          </div>
          <span>Business Info</span>
        </div>
        <div className="w-16 h-1 bg-gray-300 rounded">
          <div className={`h-full rounded transition-all ${step >= 2 ? 'bg-blue-600 w-full' : 'bg-gray-300 w-0'}`} />
        </div>
        <div className={`flex items-center space-x-2 ${step >= 2 ? 'text-blue-600' : 'text-gray-400'}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-300'}`}>
            {step > 2 ? <CheckCircle className="w-4 h-4" /> : '2'}
          </div>
          <span>Product Catalog</span>
        </div>
      </div>

      {step === 1 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Store className="w-5 h-5" />
              <span>Business Information</span>
            </CardTitle>
            <CardDescription>
              Tell us about your business so we can create an optimized profile
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleBusinessSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="businessName">Business Name *</Label>
                  <Input
                    id="businessName"
                    value={businessData.name}
                    onChange={(e) => setBusinessData({...businessData, name: e.target.value})}
                    placeholder="e.g., Ramesh Pottery Works"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select value={businessData.category} onValueChange={(value) => setBusinessData({...businessData, category: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(cat => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="location">Location *</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <Input
                      id="location"
                      value={businessData.location}
                      onChange={(e) => setBusinessData({...businessData, location: e.target.value})}
                      placeholder="e.g., Connaught Place, New Delhi"
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gst">GST Number (Optional)</Label>
                  <Input
                    id="gst"
                    value={businessData.gst}
                    onChange={(e) => setBusinessData({...businessData, gst: e.target.value})}
                    placeholder="e.g., 07AAACR5055K1Z4"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={businessData.phone}
                    onChange={(e) => setBusinessData({...businessData, phone: e.target.value})}
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={businessData.email}
                    onChange={(e) => setBusinessData({...businessData, email: e.target.value})}
                    placeholder="ramesh@pottery.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Business Description</Label>
                <Textarea
                  id="description"
                  value={businessData.description}
                  onChange={(e) => setBusinessData({...businessData, description: e.target.value})}
                  placeholder="Tell customers about your business, specialties, and what makes you unique..."
                  rows={3}
                />
              </div>

              <Button type="submit" className="w-full">
                Continue to Product Catalog →
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5" />
                <span>Add Products/Services</span>
              </CardTitle>
              <CardDescription>
                Our AI will automatically generate descriptions and SEO tags for your products
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="productName">Product/Service Name</Label>
                  <Input
                    id="productName"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                    placeholder="e.g., Handmade Tea Cups"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="productCategory">Category</Label>
                  <Select value={newProduct.category} onValueChange={(value) => setNewProduct({...newProduct, category: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(cat => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="productPrice">Price (₹)</Label>
                  <Input
                    id="productPrice"
                    type="number"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                    placeholder="299"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="productImage">Image URL (Optional)</Label>
                  <Input
                    id="productImage"
                    value={newProduct.image}
                    onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
                    placeholder="AI will use a placeholder if empty"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="productDescription">Custom Description (Optional)</Label>
                <Textarea
                  id="productDescription"
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                  placeholder="Leave empty for AI-generated description"
                  rows={2}
                />
              </div>

              <Button onClick={addProduct} className="w-full">
                <Plus className="w-4 h-4 mr-2" />
                Add Product with AI Enhancement
              </Button>
            </CardContent>
          </Card>

          {products.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Your Product Catalog ({products.length} items)</CardTitle>
                <CardDescription>All products have been enhanced with AI-generated content</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {products.map(product => (
                    <div key={product.id} className="border rounded-lg p-4 space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold">{product.name}</h3>
                          <p className="text-sm text-gray-600">{product.category}</p>
                          <p className="font-bold text-green-600">₹{product.price}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeProduct(product.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                      <p className="text-sm text-gray-700">{product.description}</p>
                      <div className="flex flex-wrap gap-1">
                        {product.aiTags.map(tag => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t">
                  <Button onClick={completeOnboarding} className="w-full" size="lg">
                    Complete Setup & Go Live! 🚀
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}