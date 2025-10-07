import React, { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { ShoppingBag, Store, BarChart3, Brain, Users, Sparkles } from 'lucide-react';
import { BusinessOnboarding } from './components/business-onboarding';
import { MarketplaceApp } from './components/marketplace-app';
import { CRMDashboard } from './components/crm-dashboard';
import { AIAssistant } from './components/ai-assistant';

export default function App() {
  const [activeSection, setActiveSection] = useState('onboarding');
  const [userType, setUserType] = useState<'business' | 'customer' | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">ArtisanConnect</h1>
                <p className="text-sm text-gray-600">AI-Powered Local Marketplace</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant={userType === 'business' ? 'default' : 'outline'}
                onClick={() => setUserType('business')}
                className="flex items-center space-x-2"
              >
                <Store className="w-4 h-4" />
                <span>For Businesses</span>
              </Button>
              <Button
                variant={userType === 'customer' ? 'default' : 'outline'}
                onClick={() => setUserType('customer')}
                className="flex items-center space-x-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Shop Local</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!userType ? (
          // Overview Section
          <div className="space-y-12">
            {/* Hero Section */}
            <div className="text-center space-y-6">
              <h2 className="text-4xl font-bold text-gray-900">
                Empowering Local Artisans with{' '}
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  AI Technology
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Connect local artisans and small businesses with nearby customers through our intelligent marketplace platform
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="border-0 shadow-lg bg-white/60 backdrop-blur-sm">
                <CardHeader>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <Store className="w-6 h-6 text-blue-600" />
                  </div>
                  <CardTitle>Business Onboarding</CardTitle>
                  <CardDescription>
                    Easy registration with AI-powered catalog creation and SEO optimization
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• Quick business profile setup</li>
                    <li>• AI-generated product descriptions</li>
                    <li>• Automatic SEO tagging</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-white/60 backdrop-blur-sm">
                <CardHeader>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                    <ShoppingBag className="w-6 h-6 text-green-600" />
                  </div>
                  <CardTitle>Smart Marketplace</CardTitle>
                  <CardDescription>
                    AI-powered search and recommendations for local products and services
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• Location-based discovery</li>
                    <li>• Intelligent recommendations</li>
                    <li>• Real-time notifications</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-white/60 backdrop-blur-sm">
                <CardHeader>
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                    <BarChart3 className="w-6 h-6 text-purple-600" />
                  </div>
                  <CardTitle>CRM & Analytics</CardTitle>
                  <CardDescription>
                    Comprehensive dashboard with AI-driven business insights
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• Sales analytics</li>
                    <li>• Customer demographics</li>
                    <li>• Predictive insights</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-white/60 backdrop-blur-sm">
                <CardHeader>
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                    <Brain className="w-6 h-6 text-orange-600" />
                  </div>
                  <CardTitle>AI Business Assistant</CardTitle>
                  <CardDescription>
                    24/7 AI chatbot for marketing suggestions and business optimization
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• Marketing content generation</li>
                    <li>• Inventory recommendations</li>
                    <li>• Demand forecasting</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-white/60 backdrop-blur-sm">
                <CardHeader>
                  <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                    <Users className="w-6 h-6 text-indigo-600" />
                  </div>
                  <CardTitle>Customer Engagement</CardTitle>
                  <CardDescription>
                    Automated alerts, promotions, and loyalty programs
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• Smart notifications</li>
                    <li>• Personalized campaigns</li>
                    <li>• Loyalty rewards</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-white/60 backdrop-blur-sm">
                <CardHeader>
                  <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
                    <Sparkles className="w-6 h-6 text-pink-600" />
                  </div>
                  <CardTitle>AI-Powered Features</CardTitle>
                  <CardDescription>
                    Advanced machine learning for business growth and optimization
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• Image enhancement</li>
                    <li>• Price optimization</li>
                    <li>• Trend analysis</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* CTA Section */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-center text-white">
              <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Local Business?</h3>
              <p className="text-lg opacity-90 mb-6">
                Join thousands of artisans already growing their business with ArtisanConnect
              </p>
              <div className="flex justify-center space-x-4">
                <Button
                  size="lg"
                  variant="secondary"
                  onClick={() => setUserType('business')}
                  className="bg-white text-indigo-600 hover:bg-gray-100"
                >
                  Start Selling
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => setUserType('customer')}
                  className="border-white text-white hover:bg-white/10"
                >
                  Discover Local
                </Button>
              </div>
            </div>
          </div>
        ) : userType === 'business' ? (
          // Business Interface
          <Tabs defaultValue="onboarding" value={activeSection} onValueChange={setActiveSection} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 bg-white/60 backdrop-blur-sm">
              <TabsTrigger value="onboarding" className="flex items-center space-x-2">
                <Store className="w-4 h-4" />
                <span>Onboarding</span>
              </TabsTrigger>
              <TabsTrigger value="dashboard" className="flex items-center space-x-2">
                <BarChart3 className="w-4 h-4" />
                <span>Dashboard</span>
              </TabsTrigger>
              <TabsTrigger value="ai-assistant" className="flex items-center space-x-2">
                <Brain className="w-4 h-4" />
                <span>AI Assistant</span>
              </TabsTrigger>
              <TabsTrigger value="marketplace" className="flex items-center space-x-2">
                <ShoppingBag className="w-4 h-4" />
                <span>Preview Store</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="onboarding" className="space-y-6">
              <BusinessOnboarding />
            </TabsContent>

            <TabsContent value="dashboard" className="space-y-6">
              <CRMDashboard />
            </TabsContent>

            <TabsContent value="ai-assistant" className="space-y-6">
              <AIAssistant />
            </TabsContent>

            <TabsContent value="marketplace" className="space-y-6">
              <MarketplaceApp previewMode={true} />
            </TabsContent>
          </Tabs>
        ) : (
          // Customer Interface
          <MarketplaceApp />
        )}
      </main>

      {/* Back to Overview Button */}
      {userType && (
        <div className="fixed bottom-6 right-6">
          <Button
            onClick={() => setUserType(null)}
            variant="outline"
            className="bg-white/80 backdrop-blur-sm shadow-lg"
          >
            ← Back to Overview
          </Button>
        </div>
      )}
    </div>
  );
}