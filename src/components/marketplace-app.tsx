import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Search, 
  MapPin, 
  Star, 
  Heart, 
  ShoppingCart, 
  Filter, 
  Sparkles,
  Clock,
  Phone,
  MessageCircle
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  businessName: string;
  location: string;
  rating: number;
  reviews: number;
  tags: string[];
  distance: string;
}

interface MarketplaceAppProps {
  previewMode?: boolean;
}

export function MarketplaceApp({ previewMode = false }: MarketplaceAppProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('recommended');
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cart, setCart] = useState<string[]>([]);

  const sampleProducts: Product[] = [
    {
      id: '1',
      name: 'Handmade Ceramic Tea Set',
      description: 'Beautiful handcrafted ceramic tea set made with traditional techniques. Perfect for tea lovers.',
      price: 899,
      category: 'Handicrafts',
      image: 'https://images.unsplash.com/photo-1695740639466-7baecca4224d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3R0ZXJ5JTIwaGFuZG1hZGUlMjBjZXJhbWljc3xlbnwxfHx8fDE3NTk3NDExNzh8MA&ixlib=rb-4.1.0&q=80&w=400',
      businessName: 'Ramesh Pottery Works',
      location: 'Connaught Place, Delhi',
      rating: 4.8,
      reviews: 24,
      tags: ['handmade', 'ceramic', 'traditional', 'tea'],
      distance: '2.3 km'
    },
    {
      id: '2',
      name: 'Traditional Silver Jewelry',
      description: 'Elegant traditional silver jewelry crafted by skilled artisans. Perfect for special occasions.',
      price: 2499,
      category: 'Jewelry & Accessories',
      image: 'https://images.unsplash.com/photo-1707149974694-59aeae107d7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhpbmRpYW4lMjBqZXdlbHJ5JTIwdHJhZGl0aW9uYWx8ZW58MXx8fHwxNzU5NjM4Mjk5fDA&ixlib=rb-4.1.0&q=80&w=400',
      businessName: 'Meera Ornaments',
      location: 'Chandni Chowk, Delhi',
      rating: 4.9,
      reviews: 31,
      tags: ['silver', 'traditional', 'jewelry', 'handcrafted'],
      distance: '3.1 km'
    },
    {
      id: '3',
      name: 'Handwoven Cotton Fabric',
      description: 'Premium handwoven cotton fabric with vibrant colors. Perfect for traditional wear.',
      price: 450,
      category: 'Clothing & Textiles',
      image: 'https://images.unsplash.com/photo-1722694583723-b75de0918c44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXh0aWxlcyUyMGZhYnJpY3MlMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NTk3NDExODR8MA&ixlib=rb-4.1.0&q=80&w=400',
      businessName: 'Textile Haven',
      location: 'Karol Bagh, Delhi',
      rating: 4.6,
      reviews: 18,
      tags: ['cotton', 'handwoven', 'fabric', 'colorful'],
      distance: '1.8 km'
    },
    {
      id: '4',
      name: 'Decorative Wall Hangings',
      description: 'Beautiful handmade wall hangings that add charm to any living space.',
      price: 699,
      category: 'Home Decor',
      image: 'https://images.unsplash.com/photo-1757525473782-c9f3231238d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwZGVjb3IlMjBoYW5kbWFkZSUyMGNyYWZ0c3xlbnwxfHx8fDE3NTk3NDExODd8MA&ixlib=rb-4.1.0&q=80&w=400',
      businessName: 'Craft Corner',
      location: 'Lajpat Nagar, Delhi',
      rating: 4.7,
      reviews: 12,
      tags: ['decor', 'handmade', 'wall', 'artistic'],
      distance: '4.2 km'
    }
  ];

  const categories = [
    'All Categories',
    'Handicrafts',
    'Food & Beverages',
    'Clothing & Textiles', 
    'Jewelry & Accessories',
    'Home Decor',
    'Art & Paintings',
    'Services'
  ];

  const [filteredProducts, setFilteredProducts] = useState(sampleProducts);
  const [aiRecommendations, setAiRecommendations] = useState<Product[]>([]);

  useEffect(() => {
    let filtered = sampleProducts;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Filter by category
    if (selectedCategory !== 'all' && selectedCategory !== 'All Categories') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Filter by price range
    if (priceRange !== 'all') {
      const [min, max] = priceRange.split('-').map(Number);
      filtered = filtered.filter(product => 
        product.price >= min && (max ? product.price <= max : true)
      );
    }

    // Sort products
    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'distance') {
      filtered.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
    }

    setFilteredProducts(filtered);

    // Generate AI recommendations based on user behavior (mock)
    const recommendations = sampleProducts.slice(0, 2);
    setAiRecommendations(recommendations);
  }, [searchQuery, selectedCategory, priceRange, sortBy, sampleProducts]);

  const toggleWishlist = (productId: string) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
    toast.success(wishlist.includes(productId) ? 'Removed from wishlist' : 'Added to wishlist');
  };

  const addToCart = (productId: string) => {
    setCart(prev => [...prev, productId]);
    toast.success('Added to cart');
  };

  const contactSeller = (businessName: string) => {
    toast.success(`Notification sent to ${businessName}! They'll contact you soon.`);
  };

  return (
    <div className="space-y-6">
      {previewMode && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-semibold text-blue-800 mb-2">🔍 Store Preview Mode</h3>
          <p className="text-blue-700">This is how your products will appear to customers in the marketplace</p>
        </div>
      )}

      {/* Search and Filters */}
      <Card className="bg-white/60 backdrop-blur-sm">
        <CardContent className="p-6">
          <div className="space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search for products, services, or businesses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4"
              />
              <Button 
                variant="outline" 
                size="sm" 
                className="absolute right-2 top-1.5"
              >
                <Filter className="w-4 h-4" />
              </Button>
            </div>

            {/* Quick Filters */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.slice(1).map(cat => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger>
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Prices</SelectItem>
                  <SelectItem value="0-500">Under ₹500</SelectItem>
                  <SelectItem value="500-1000">₹500 - ₹1000</SelectItem>
                  <SelectItem value="1000-2500">₹1000 - ₹2500</SelectItem>
                  <SelectItem value="2500">Above ₹2500</SelectItem>
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue placeholder="Sort By" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recommended">Recommended</SelectItem>
                  <SelectItem value="distance">Nearest First</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="outline" className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>Within 5km</span>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="browse" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 bg-white/60 backdrop-blur-sm">
          <TabsTrigger value="browse">Browse All</TabsTrigger>
          <TabsTrigger value="recommendations">
            <Sparkles className="w-4 h-4 mr-2" />
            AI Picks
          </TabsTrigger>
          <TabsTrigger value="nearby">
            <MapPin className="w-4 h-4 mr-2" />
            Nearby
          </TabsTrigger>
        </TabsList>

        <TabsContent value="browse" className="space-y-6">
          {filteredProducts.length === 0 ? (
            <Card className="text-center p-8">
              <CardContent>
                <p className="text-gray-500">No products found matching your criteria.</p>
                <Button 
                  variant="outline" 
                  className="mt-4"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                    setPriceRange('all');
                  }}
                >
                  Clear Filters
                </Button>
              </CardContent>
            </Card>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <p className="text-gray-600">
                  Showing {filteredProducts.length} products
                </p>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-500">Updated 2 mins ago</span>
                </div>
              </div>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map(product => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    wishlist={wishlist}
                    toggleWishlist={toggleWishlist}
                    addToCart={addToCart}
                    contactSeller={contactSeller}
                  />
                ))}
              </div>
            </>
          )}
        </TabsContent>

        <TabsContent value="recommendations" className="space-y-6">
          <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-purple-600" />
                <span>AI Recommended For You</span>
              </CardTitle>
              <CardDescription>
                Based on your preferences and browsing history
              </CardDescription>
            </CardHeader>
          </Card>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {aiRecommendations.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                wishlist={wishlist}
                toggleWishlist={toggleWishlist}
                addToCart={addToCart}
                contactSeller={contactSeller}
              />
            ))}
          </div>

          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-6">
              <h3 className="font-semibold text-blue-800 mb-2">💡 Smart Suggestions</h3>
              <ul className="space-y-1 text-blue-700 text-sm">
                <li>• People like you often buy ceramic items for home decoration</li>
                <li>• Handmade jewelry is trending in your area this month</li>
                <li>• Similar customers also purchased textile products</li>
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="nearby" className="space-y-6">
          <Card className="bg-green-50 border-green-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-green-600" />
                <span>Businesses Near You</span>
              </CardTitle>
              <CardDescription>
                Supporting local artisans within 5km of your location
              </CardDescription>
            </CardHeader>
          </Card>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sampleProducts
              .sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance))
              .map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  wishlist={wishlist}
                  toggleWishlist={toggleWishlist}
                  addToCart={addToCart}
                  contactSeller={contactSeller}
                />
              ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Floating Cart */}
      {cart.length > 0 && (
        <div className="fixed bottom-6 right-6">
          <Button
            className="rounded-full w-14 h-14 shadow-lg relative"
          >
            <ShoppingCart className="w-6 h-6" />
            <Badge className="absolute -top-2 -right-2 bg-red-500 text-white text-xs">
              {cart.length}
            </Badge>
          </Button>
        </div>
      )}
    </div>
  );
}

interface ProductCardProps {
  product: Product;
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  addToCart: (id: string) => void;
  contactSeller: (name: string) => void;
}

function ProductCard({ product, wishlist, toggleWishlist, addToCart, contactSeller }: ProductCardProps) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 bg-white/80 backdrop-blur-sm">
      <CardHeader className="p-0">
        <div className="relative">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-48 object-cover rounded-t-lg"
          />
          <Button
            variant="ghost"
            size="sm"
            className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm hover:bg-white"
            onClick={() => toggleWishlist(product.id)}
          >
            <Heart className={`w-4 h-4 ${wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
          </Button>
          <Badge className="absolute top-2 left-2 bg-green-600">
            {product.distance}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-lg">{product.name}</h3>
          <p className="text-sm text-gray-600">{product.businessName}</p>
          <div className="flex items-center space-x-1 text-sm text-gray-500">
            <MapPin className="w-3 h-3" />
            <span>{product.location}</span>
          </div>
        </div>
        
        <p className="text-sm text-gray-700 line-clamp-2">{product.description}</p>
        
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{product.rating}</span>
            <span className="text-sm text-gray-500">({product.reviews})</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1">
          {product.tags.slice(0, 3).map(tag => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="text-xl font-bold text-green-600">
            ₹{product.price}
          </div>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => contactSeller(product.businessName)}
            >
              <MessageCircle className="w-4 h-4" />
            </Button>
            <Button
              size="sm"
              onClick={() => addToCart(product.id)}
            >
              <ShoppingCart className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}