import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  TrendingUp, 
  Users, 
  ShoppingBag, 
  Star, 
  ArrowUp, 
  ArrowDown,
  Calendar,
  MapPin,
  Heart,
  MessageCircle,
  Sparkles,
  Bell,
  Target,
  DollarSign
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

export function CRMDashboard() {
  const [timeRange, setTimeRange] = useState('7d');

  // Sample analytics data
  const salesData = [
    { name: 'Mon', sales: 1200, orders: 8 },
    { name: 'Tue', sales: 1900, orders: 12 },
    { name: 'Wed', sales: 800, orders: 5 },
    { name: 'Thu', sales: 2400, orders: 15 },
    { name: 'Fri', sales: 3200, orders: 20 },
    { name: 'Sat', sales: 2800, orders: 18 },
    { name: 'Sun', sales: 1600, orders: 10 }
  ];

  const categoryData = [
    { name: 'Handicrafts', value: 45, color: '#8884d8' },
    { name: 'Jewelry', value: 30, color: '#82ca9d' },
    { name: 'Textiles', value: 15, color: '#ffc658' },
    { name: 'Home Decor', value: 10, color: '#ff7300' }
  ];

  const customerDemographics = [
    { age: '18-25', count: 12 },
    { age: '26-35', count: 28 },
    { age: '36-45', count: 35 },
    { age: '46-55', count: 20 },
    { age: '55+', count: 8 }
  ];

  const recentActivity = [
    {
      id: 1,
      type: 'wishlist',
      customer: 'Priya Sharma',
      product: 'Ceramic Tea Set',
      time: '2 minutes ago',
      action: 'Added to wishlist'
    },
    {
      id: 2,
      type: 'inquiry',
      customer: 'Rajesh Kumar',
      product: 'Silver Jewelry',
      time: '15 minutes ago',
      action: 'Sent inquiry'
    },
    {
      id: 3,
      type: 'purchase',
      customer: 'Meera Patel',
      product: 'Cotton Fabric',
      time: '1 hour ago',
      action: 'Completed purchase'
    },
    {
      id: 4,
      type: 'review',
      customer: 'Amit Singh',
      product: 'Wall Hanging',
      time: '3 hours ago',
      action: 'Left 5-star review'
    }
  ];

  const aiInsights = [
    {
      type: 'trend',
      title: 'Sales Peak Detected',
      description: 'Your sales are 30% higher on Fridays. Consider promoting special Friday deals.',
      priority: 'high'
    },
    {
      type: 'recommendation',
      title: 'Bundle Opportunity',
      description: 'Customers who buy tea sets often purchase matching cups. Create a bundle offer.',
      priority: 'medium'
    },
    {
      type: 'seasonal',
      title: 'Festival Season Approaching',
      description: 'Diwali is in 3 weeks. Historical data shows 150% increase in decorative items.',
      priority: 'high'
    },
    {
      type: 'inventory',
      title: 'Restock Alert',
      description: 'Ceramic products are selling fast. Consider restocking based on current demand.',
      priority: 'medium'
    }
  ];

  const topProducts = [
    { name: 'Ceramic Tea Set', sales: 24, revenue: 21600, trend: 'up' },
    { name: 'Silver Earrings', sales: 18, revenue: 44982, trend: 'up' },
    { name: 'Cotton Fabric', sales: 15, revenue: 6750, trend: 'down' },
    { name: 'Wall Decor', sales: 12, revenue: 8388, trend: 'up' },
    { name: 'Handmade Bags', sales: 9, revenue: 7200, trend: 'down' }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'wishlist': return <Heart className="w-4 h-4 text-red-500" />;
      case 'inquiry': return <MessageCircle className="w-4 h-4 text-blue-500" />;
      case 'purchase': return <ShoppingBag className="w-4 h-4 text-green-500" />;
      case 'review': return <Star className="w-4 h-4 text-yellow-500" />;
      default: return <Bell className="w-4 h-4 text-gray-500" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-red-200 bg-red-50';
      case 'medium': return 'border-yellow-200 bg-yellow-50';
      case 'low': return 'border-green-200 bg-green-50';
      default: return 'border-gray-200 bg-gray-50';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Business Dashboard</h2>
          <p className="text-gray-600">Track your performance and grow your business</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm">
            <Calendar className="w-4 h-4 mr-2" />
            Last 7 days
          </Button>
          <Button size="sm">
            Export Report
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-600 text-sm font-medium">Total Revenue</p>
                <p className="text-2xl font-bold text-blue-900">₹94,920</p>
                <div className="flex items-center text-sm text-green-600 mt-1">
                  <ArrowUp className="w-3 h-3 mr-1" />
                  <span>+12.5% from last week</span>
                </div>
              </div>
              <div className="bg-blue-200 rounded-full p-3">
                <DollarSign className="w-6 h-6 text-blue-700" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-600 text-sm font-medium">Total Orders</p>
                <p className="text-2xl font-bold text-green-900">88</p>
                <div className="flex items-center text-sm text-green-600 mt-1">
                  <ArrowUp className="w-3 h-3 mr-1" />
                  <span>+8.2% from last week</span>
                </div>
              </div>
              <div className="bg-green-200 rounded-full p-3">
                <ShoppingBag className="w-6 h-6 text-green-700" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-600 text-sm font-medium">New Customers</p>
                <p className="text-2xl font-bold text-purple-900">23</p>
                <div className="flex items-center text-sm text-red-600 mt-1">
                  <ArrowDown className="w-3 h-3 mr-1" />
                  <span>-2.1% from last week</span>
                </div>
              </div>
              <div className="bg-purple-200 rounded-full p-3">
                <Users className="w-6 h-6 text-purple-700" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-600 text-sm font-medium">Avg. Rating</p>
                <p className="text-2xl font-bold text-yellow-900">4.8</p>
                <div className="flex items-center text-sm text-green-600 mt-1">
                  <ArrowUp className="w-3 h-3 mr-1" />
                  <span>+0.2 from last week</span>
                </div>
              </div>
              <div className="bg-yellow-200 rounded-full p-3">
                <Star className="w-6 h-6 text-yellow-700" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="analytics" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-white/60 backdrop-blur-sm">
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="customers">Customers</TabsTrigger>
          <TabsTrigger value="products">Products</TabsTrigger>
          <TabsTrigger value="insights">AI Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Sales Trend</CardTitle>
                <CardDescription>Daily sales performance</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip formatter={(value, name) => [`₹${value}`, 'Sales']} />
                    <Line 
                      type="monotone" 
                      dataKey="sales" 
                      stroke="#8884d8" 
                      strokeWidth={2}
                      dot={{ fill: '#8884d8' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Sales by Category</CardTitle>
                <CardDescription>Revenue distribution</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({name, value}) => `${name}: ${value}%`}
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Customer Demographics</CardTitle>
              <CardDescription>Age distribution of your customers</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={customerDemographics}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="age" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="customers" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Customer Activity</CardTitle>
              <CardDescription>Real-time updates on customer interactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map(activity => (
                  <div key={activity.id} className="flex items-center space-x-4 p-4 rounded-lg border bg-gray-50">
                    <div className="flex-shrink-0">
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{activity.customer}</p>
                      <p className="text-sm text-gray-600">{activity.action} - {activity.product}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">{activity.time}</p>
                      <Button variant="outline" size="sm" className="mt-1">
                        Respond
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Customer Locations</CardTitle>
                <CardDescription>Where your customers are located</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="flex items-center"><MapPin className="w-4 h-4 mr-2" />Connaught Place</span>
                    <Badge>32%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="flex items-center"><MapPin className="w-4 h-4 mr-2" />Karol Bagh</span>
                    <Badge>24%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="flex items-center"><MapPin className="w-4 h-4 mr-2" />Lajpat Nagar</span>
                    <Badge>18%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="flex items-center"><MapPin className="w-4 h-4 mr-2" />Chandni Chowk</span>
                    <Badge>15%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="flex items-center"><MapPin className="w-4 h-4 mr-2" />Others</span>
                    <Badge>11%</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Customer Preferences</CardTitle>
                <CardDescription>Popular product categories</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span>Handmade Items</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 h-2 bg-gray-200 rounded-full">
                        <div className="w-16 h-2 bg-blue-600 rounded-full"></div>
                      </div>
                      <span className="text-sm">80%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Traditional Design</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 h-2 bg-gray-200 rounded-full">
                        <div className="w-14 h-2 bg-green-600 rounded-full"></div>
                      </div>
                      <span className="text-sm">70%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Eco-Friendly</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 h-2 bg-gray-200 rounded-full">
                        <div className="w-12 h-2 bg-purple-600 rounded-full"></div>
                      </div>
                      <span className="text-sm">60%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="products" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Top Performing Products</CardTitle>
              <CardDescription>Your best-selling items this month</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topProducts.map((product, index) => (
                  <div key={product.name} className="flex items-center justify-between p-4 rounded-lg border bg-gray-50">
                    <div className="flex items-center space-x-4">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-blue-600">#{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-medium">{product.name}</p>
                        <p className="text-sm text-gray-600">{product.sales} sales</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-600">₹{product.revenue.toLocaleString()}</p>
                      <div className="flex items-center">
                        {product.trend === 'up' ? (
                          <ArrowUp className="w-4 h-4 text-green-500" />
                        ) : (
                          <ArrowDown className="w-4 h-4 text-red-500" />
                        )}
                        <span className={`text-sm ${product.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                          {product.trend === 'up' ? 'Growing' : 'Declining'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-purple-600" />
                <span>AI-Powered Business Insights</span>
              </CardTitle>
              <CardDescription>
                Smart recommendations to grow your business
              </CardDescription>
            </CardHeader>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            {aiInsights.map((insight, index) => (
              <Card key={index} className={`border-l-4 ${getPriorityColor(insight.priority)}`}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold mb-2">{insight.title}</h3>
                      <p className="text-sm text-gray-600 mb-3">{insight.description}</p>
                      <Badge variant={insight.priority === 'high' ? 'destructive' : 'secondary'}>
                        {insight.priority} priority
                      </Badge>
                    </div>
                    <div className="ml-4">
                      <Target className="w-5 h-5 text-gray-400" />
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="mt-4 w-full">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Predictive Analytics</CardTitle>
              <CardDescription>AI forecasts for your business</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <h3 className="font-semibold text-blue-800">Next Week Sales</h3>
                  <p className="text-2xl font-bold text-blue-600 mt-2">₹1,25,000</p>
                  <p className="text-sm text-blue-600 mt-1">+15% projected growth</p>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <h3 className="font-semibold text-green-800">Peak Day</h3>
                  <p className="text-2xl font-bold text-green-600 mt-2">Friday</p>
                  <p className="text-sm text-green-600 mt-1">Best performance day</p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <h3 className="font-semibold text-purple-800">Trending Category</h3>
                  <p className="text-2xl font-bold text-purple-600 mt-2">Jewelry</p>
                  <p className="text-sm text-purple-600 mt-1">High demand expected</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}