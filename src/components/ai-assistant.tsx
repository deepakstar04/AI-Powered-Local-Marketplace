import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { 
  Brain, 
  Send, 
  Sparkles, 
  TrendingUp, 
  Calendar, 
  Image,
  MessageCircle,
  Lightbulb,
  Target,
  BarChart3,
  Users,
  ShoppingBag,
  Zap
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface ChatMessage {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  suggestions?: string[];
  generatedContent?: {
    type: 'social-post' | 'description' | 'campaign' | 'insights';
    content: string;
    extras?: any;
  };
}

export function AIAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'ai',
      content: "Hello! I'm your AI Business Assistant. I can help you with marketing content, business insights, inventory suggestions, and much more. What would you like to work on today?",
      timestamp: new Date(),
      suggestions: [
        "Generate Diwali promotion post",
        "Analyze my sales trends",
        "What should I restock?",
        "Create product descriptions"
      ]
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickActions = [
    {
      title: "Marketing Content",
      description: "Generate social media posts, campaigns, and promotional content",
      icon: <Image className="w-5 h-5" />,
      action: "Generate a Diwali marketing post for my handicraft business"
    },
    {
      title: "Sales Analysis",
      description: "Get insights about your sales patterns and trends",
      icon: <BarChart3 className="w-5 h-5" />,
      action: "Analyze my sales data and give me insights"
    },
    {
      title: "Inventory Help",
      description: "Smart recommendations for restocking and inventory management",
      icon: <ShoppingBag className="w-5 h-5" />,
      action: "What products should I restock based on recent sales?"
    },
    {
      title: "Customer Insights",
      description: "Understand your customer behavior and preferences",
      icon: <Users className="w-5 h-5" />,
      action: "Tell me about my customer demographics and preferences"
    }
  ];

  const generateAIResponse = (userMessage: string): ChatMessage => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('diwali') || lowerMessage.includes('festival') || lowerMessage.includes('marketing') || lowerMessage.includes('post')) {
      return {
        id: Date.now().toString(),
        type: 'ai',
        content: "I've created a Diwali marketing post for your business! This combines festive appeal with your unique handcrafted products.",
        timestamp: new Date(),
        generatedContent: {
          type: 'social-post',
          content: `🪔✨ This Diwali, light up your home with authentic handcrafted treasures! ✨🪔

Discover our exclusive Diwali collection:
🎨 Hand-painted diyas and rangoli decorations
🏺 Traditional ceramic pieces for your puja room
🎁 Unique gift sets for your loved ones

Special Diwali Offer: 20% OFF on orders above ₹1000
Free home delivery within 5km!

#Diwali2024 #Handmade #LocalArtisan #AuthenticCrafts #DiwaliDecor #SupportLocal`,
          extras: {
            hashtags: ['#Diwali2024', '#Handmade', '#LocalArtisan', '#AuthenticCrafts'],
            bestTime: 'Post between 6-8 PM for maximum engagement',
            platforms: ['Instagram', 'Facebook', 'WhatsApp Status']
          }
        },
        suggestions: [
          "Create WhatsApp message version",
          "Generate festival email campaign",
          "Design promotional flyer text",
          "Plan post-Diwali follow-up"
        ]
      };
    }
    
    if (lowerMessage.includes('sales') || lowerMessage.includes('analysis') || lowerMessage.includes('trend')) {
      return {
        id: Date.now().toString(),
        type: 'ai',
        content: "Based on your sales data analysis, here are the key insights I've discovered:",
        timestamp: new Date(),
        generatedContent: {
          type: 'insights',
          content: `📊 Sales Analysis Report

🔥 Top Performers:
• Ceramic tea sets: 45% of total revenue
• Silver jewelry: High margin, growing demand
• Traditional textiles: Steady seasonal sales

📈 Trends Identified:
• Friday sales are 30% higher than other days
• Customers aged 26-45 are your primary buyers
• Bundle purchases increased by 25% this month

🎯 Recommendations:
• Launch "Friday Special" weekly deals
• Create ceramic + textile bundles
• Target marketing to 26-45 age group
• Prepare inventory for upcoming festival season

💡 Opportunity: Tea set buyers often purchase matching items. Consider cross-selling campaigns!`,
          extras: {
            keyMetrics: {
              bestDay: 'Friday',
              topCategory: 'Ceramics',
              avgOrderValue: '₹1,247',
              repeatCustomers: '34%'
            }
          }
        },
        suggestions: [
          "Create Friday special campaign",
          "Design bundle offers",
          "Plan inventory for festivals",
          "Analyze customer segments"
        ]
      };
    }
    
    if (lowerMessage.includes('restock') || lowerMessage.includes('inventory') || lowerMessage.includes('stock')) {
      return {
        id: Date.now().toString(),
        type: 'ai',
        content: "Here's my smart inventory analysis and restocking recommendations:",
        timestamp: new Date(),
        generatedContent: {
          type: 'insights',
          content: `📦 Inventory Recommendations

🚨 Urgent Restocking Needed:
• Ceramic tea cups (only 3 left, selling 2-3 daily)
• Silver earrings (high demand, low stock)
• Cotton fabric - blue prints (festival season approaching)

⚡ Trending Items to Stock Up:
• Traditional wall hangings (Diwali demand expected)
• Decorative diyas and candles
• Gift packaging materials

📊 Seasonal Insights:
• Festival season starts in 3 weeks
• Historical data shows 150% increase in decorative items
• Gift items see 200% boost during this period

💰 Budget Optimization:
Focus 60% budget on ceramics, 25% on jewelry, 15% on seasonal items

🎯 Smart Tip: Order ceramic items in bulk now to meet festival demand and get better wholesale rates!`,
          extras: {
            urgentItems: 3,
            budgetAllocation: { ceramics: 60, jewelry: 25, seasonal: 15 },
            expectedDemandIncrease: '150%'
          }
        },
        suggestions: [
          "Get supplier contact details",
          "Calculate order quantities",
          "Plan festival inventory",
          "Set up low-stock alerts"
        ]
      };
    }
    
    if (lowerMessage.includes('customer') || lowerMessage.includes('demographic') || lowerMessage.includes('preference')) {
      return {
        id: Date.now().toString(),
        type: 'ai',
        content: "Here's a detailed analysis of your customer base and their preferences:",
        timestamp: new Date(),
        generatedContent: {
          type: 'insights',
          content: `👥 Customer Demographics & Insights

🎯 Primary Audience:
• Age: 26-45 years (63% of customers)
• Location: Within 5km radius (78%)
• Income: Middle to upper-middle class
• Values: Quality, authenticity, local artisans

🛍️ Shopping Behavior:
• Average order value: ₹1,247
• Repeat purchase rate: 34%
• Peak shopping: Friday evenings
• Preferred payment: UPI (67%), Cards (23%)

❤️ Product Preferences:
• Handmade items: 89% preference
• Traditional designs: 76% preference
• Eco-friendly materials: 61% preference
• Custom/personalized: 43% interest

📍 Geographic Distribution:
• Connaught Place: 32%
• Karol Bagh: 24%  
• Lajpat Nagar: 18%
• Chandni Chowk: 15%

💡 Opportunity: 67% of customers are interested in workshops/demonstrations. Consider hosting craft sessions!`,
          extras: {
            totalCustomers: 156,
            avgAge: 34,
            loyaltyRate: '34%',
            workshopInterest: '67%'
          }
        },
        suggestions: [
          "Plan customer workshop events",
          "Create loyalty program",
          "Design targeted campaigns",
          "Analyze purchase patterns"
        ]
      };
    }
    
    // Default responses for other queries
    const defaultResponses = [
      {
        content: "I'd be happy to help you with that! Could you provide more specific details about what you'd like to accomplish?",
        suggestions: ["Generate marketing content", "Analyze sales data", "Get inventory insights", "Customer analysis"]
      },
      {
        content: "Great question! I can help you optimize your business strategy. What specific area would you like to focus on?",
        suggestions: ["Social media marketing", "Product descriptions", "Pricing strategy", "Seasonal planning"]
      }
    ];
    
    const randomResponse = defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
    
    return {
      id: Date.now().toString(),
      type: 'ai',
      content: randomResponse.content,
      timestamp: new Date(),
      suggestions: randomResponse.suggestions
    };
  };

  const sendMessage = async (message?: string) => {
    const messageToSend = message || inputMessage;
    if (!messageToSend.trim()) return;

    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: messageToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const aiResponse = generateAIResponse(messageToSend);
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const copyContent = (content: string) => {
    navigator.clipboard.writeText(content);
    toast.success('Content copied to clipboard!');
  };

  const useGeneratedContent = (content: string) => {
    toast.success('Content ready to use! You can now post it on your preferred platform.');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Brain className="w-6 h-6 text-purple-600" />
            <span>AI Business Assistant</span>
          </CardTitle>
          <CardDescription>
            Get smart recommendations, generate marketing content, and grow your business with AI
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Chat Interface */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="h-96">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Chat with AI Assistant</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col h-80">
              {/* Messages */}
              <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                {messages.map(message => (
                  <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] p-3 rounded-lg ${
                      message.type === 'user' 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-gray-100 text-gray-900'
                    }`}>
                      <p className="text-sm">{message.content}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {message.timestamp.toLocaleTimeString()}
                      </p>
                      
                      {/* Generated Content */}
                      {message.generatedContent && (
                        <div className="mt-3 p-3 bg-white rounded border">
                          <pre className="text-xs text-gray-800 whitespace-pre-wrap font-sans">
                            {message.generatedContent.content}
                          </pre>
                          <div className="flex space-x-2 mt-2">
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => copyContent(message.generatedContent!.content)}
                            >
                              Copy
                            </Button>
                            <Button 
                              size="sm"
                              onClick={() => useGeneratedContent(message.generatedContent!.content)}
                            >
                              Use Content
                            </Button>
                          </div>
                        </div>
                      )}
                      
                      {/* Suggestions */}
                      {message.suggestions && (
                        <div className="mt-3 space-y-1">
                          {message.suggestions.map((suggestion, idx) => (
                            <Button
                              key={idx}
                              variant="ghost"
                              size="sm"
                              className="text-xs h-auto p-1 justify-start text-left w-full"
                              onClick={() => sendMessage(suggestion)}
                            >
                              {suggestion}
                            </Button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 p-3 rounded-lg">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
              
              {/* Input */}
              <div className="flex space-x-2">
                <Input
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me anything about your business..."
                  className="flex-1"
                />
                <Button onClick={() => sendMessage()} disabled={!inputMessage.trim()}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <Zap className="w-5 h-5 text-yellow-500" />
                <span>Quick Actions</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {quickActions.map((action, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="w-full h-auto p-4 flex flex-col items-start space-y-2"
                  onClick={() => sendMessage(action.action)}
                >
                  <div className="flex items-center space-x-2 w-full">
                    {action.icon}
                    <span className="font-medium">{action.title}</span>
                  </div>
                  <p className="text-xs text-gray-600 text-left">
                    {action.description}
                  </p>
                </Button>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <Lightbulb className="w-5 h-5 text-orange-500" />
                <span>AI Tips</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="bg-blue-50 p-3 rounded-lg">
                <p className="text-sm text-blue-800">
                  💡 Try asking: "What's the best time to post on social media for my audience?"
                </p>
              </div>
              <div className="bg-green-50 p-3 rounded-lg">
                <p className="text-sm text-green-800">
                  📸 Ask me to generate product descriptions with SEO keywords
                </p>
              </div>
              <div className="bg-purple-50 p-3 rounded-lg">
                <p className="text-sm text-purple-800">
                  🎯 Get personalized marketing strategies based on your data
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">AI Capabilities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary">✓</Badge>
                  <span>Marketing content generation</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary">✓</Badge>
                  <span>Sales trend analysis</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary">✓</Badge>
                  <span>Inventory management</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary">✓</Badge>
                  <span>Customer insights</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary">✓</Badge>
                  <span>Seasonal planning</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary">✓</Badge>
                  <span>Competitive analysis</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}