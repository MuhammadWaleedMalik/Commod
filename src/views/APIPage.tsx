import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { websiteInfo } from '../data/website/info';
import { colors } from '../data/colors/theme';
import { 
  FaKey, 
  FaCode, 
  FaShieldAlt, 
  FaChartLine, 
  FaRocket, 
  FaCog,
  FaCopy,
  FaCheck,
  FaPlay,
  FaHistory,
  FaBook,
  FaTerminal,
  FaDatabase,
  FaCloud,
  FaLock,
  FaBolt,
  FaGlobe,
  FaUser,
  FaServer,
  FaNetworkWired,
  FaMicrochip,
  FaMobile,
  FaDesktop,
  FaSync,
  FaExpand,
  FaCompress,
  FaEye,
  FaEyeSlash
} from 'react-icons/fa';

// Import language files for API page
import enApi from '../data/text/en/api.json';
import zhApi from '../data/text/zh/api.json';
import jaApi from '../data/text/ja/api.json';
import esApi from '../data/text/es/api.json';

const languageMap = {
  en: enApi,
  zh: zhApi,
  ja: jaApi,
  es: esApi,
};

interface ApiContent {
  title: string;
  subtitle: string;
  tabs: {
    overview: string;
    documentation: string;
    testing: string;
    monitoring: string;
    settings: string;
  };
  stats: {
    callsToday: string;
    successRate: string;
    uptime: string;
    responseTime: string;
    activeUsers: string;
    dataPoints: string;
  };
  apis: Array<{
    id: string;
    name: string;
    description: string;
    category: string;
    endpoint: string;
    method: string;
    parameters: Array<{
      name: string;
      type: string;
      required: boolean;
      description: string;
      example: string;
    }>;
    example: string;
    response: string;
  }>;
  testing: {
    title: string;
    tryButton: string;
    clearButton: string;
    response: string;
    loading: string;
    parameters: string;
    headers: string;
    body: string;
  };
  quickActions: {
    documentation: string;
    settings: string;
    history: string;
    examples: string;
    support: string;
    status: string;
  };
  apiKey: {
    title: string;
    description: string;
    regenerate: string;
    show: string;
    hide: string;
    copied: string;
  };
}

// Mock API data
const mockAPIs = [
  {
    id: 'currency-api',
    name: 'Currency Exchange API',
    description: 'Real-time currency exchange rates and conversions with historical data',
    category: 'financial',
    endpoint: '/api/v1/currency/exchange',
    method: 'GET',
    parameters: [
      { name: 'from', type: 'string', required: true, description: 'Source currency code', example: 'USD' },
      { name: 'to', type: 'string', required: true, description: 'Target currency code', example: 'EUR' },
      { name: 'amount', type: 'number', required: false, description: 'Amount to convert', example: '100' },
      { name: 'date', type: 'string', required: false, description: 'Historical date (YYYY-MM-DD)', example: '2024-01-15' }
    ],
    example: `fetch('https://api.${websiteInfo.name}.com/v1/currency/exchange?from=USD&to=EUR&amount=100', {
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  }
})
.then(response => response.json())
.then(data => console.log(data));`,
    response: `{
  "success": true,
  "data": {
    "from": "USD",
    "to": "EUR",
    "rate": 0.85,
    "amount": 100,
    "converted": 85,
    "timestamp": "2024-01-15T10:30:00Z"
  }
}`
  },
  {
    id: 'commodities-api',
    name: 'Commodities Prices API',
    description: 'Live commodities prices, historical data, and market analytics',
    category: 'financial',
    endpoint: '/api/v1/commodities/prices',
    method: 'GET',
    parameters: [
      { name: 'symbol', type: 'string', required: true, description: 'Commodity symbol', example: 'gold' },
      { name: 'timeframe', type: 'string', required: false, description: 'Timeframe for data', example: '1d' },
      { name: 'start_date', type: 'string', required: false, description: 'Start date for historical data', example: '2024-01-01' },
   
    ],
    example: `fetch('https://api.${websiteInfo.name}.com/v1/commodities/prices?symbol=gold&timeframe=1d', {
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY'
  }
})
.then(response => response.json())
.then(data => console.log(data));`,
    response: `{
  "success": true,
  "data": {
    "symbol": "gold",
    "price": 1950.42,
    "change": 12.50,
    "change_percent": 0.65,
    "timestamp": "2024-01-15T10:30:00Z",
    "unit": "USD per ounce"
  }
}`
  },
  {
    id: 'market-data-api',
    name: 'Market Data API',
    description: 'Comprehensive financial market data, indices, and analytics',
    category: 'financial',
    endpoint: '/api/v1/market/data',
    method: 'GET',
    parameters: [
      { name: 'symbols', type: 'string[]', required: true, description: 'Array of symbols', example: 'AAPL,GOOGL' },
      { name: 'fields', type: 'string[]', required: false, description: 'Specific data fields', example: 'price,volume' },
      { name: 'interval', type: 'string', required: false, description: 'Data interval', example: '1h' }
    ],
    example: `fetch('https://api.${websiteInfo.name}.com/v1/market/data?symbols=AAPL,GOOGL&fields=price,volume', {
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY'
  }
})
.then(response => response.json())
.then(data => console.log(data));`,
    response: `{
  "success": true,
  "data": [
    {
      "symbol": "AAPL",
      "price": 185.43,
      "volume": 45678901,
      "timestamp": "2024-01-15T10:30:00Z"
    },
    {
      "symbol": "GOOGL",
      "price": 145.67,
      "volume": 23456789,
      "timestamp": "2024-01-15T10:30:00Z"
    }
  ]
}`
  },
  {
    id: 'user-profile-api',
    name: 'User Profile API',
    description: 'Manage user profiles, preferences, and account information',
    category: 'user',
    endpoint: '/api/v1/user/profile',
    method: 'GET',
    parameters: [
      { name: 'user_id', type: 'string', required: true, description: 'User identifier', example: 'user_123' },
      { name: 'fields', type: 'string[]', required: false, description: 'Profile fields to include', example: 'name,email,preferences' }
    ],
    example: `fetch('https://api.${websiteInfo.name}.com/v1/user/profile?user_id=user_123', {
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY'
  }
})
.then(response => response.json())
.then(data => console.log(data));`,
    response: `{
  "success": true,
  "data": {
    "user_id": "user_123",
    "name": "John Doe",
    "email": "john@example.com",
    "preferences": {
      "currency": "USD",
      "language": "en",
      "timezone": "UTC"
    },
    "created_at": "2024-01-01T00:00:00Z"
  }
}`
  }
];

const APIPage: React.FC = () => {
  const { currentLanguage } = useLanguage();
  const [activeTab, setActiveTab] = useState('overview');
  const [apiKey, setApiKey] = useState('');
  const [showApiKey, setShowApiKey] = useState(false);
  const [copied, setCopied] = useState(false);
  const [selectedAPI, setSelectedAPI] = useState(mockAPIs[0]);
  const [testParams, setTestParams] = useState({});
  const [testHeaders, setTestHeaders] = useState({});
  const [testBody, setTestBody] = useState('');
  const [testResponse, setTestResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    parameters: true,
    headers: false,
    body: false,
    response: false
  });

  const apiContent = languageMap[currentLanguage?.code as keyof typeof languageMap] as ApiContent || languageMap.en;

  // Generate mock API key on component mount
  useEffect(() => {
    setApiKey(`sk_live_${Math.random().toString(36).substr(2, 32)}`);
    // Initialize default headers
    setTestHeaders({
      'Authorization': `Bearer sk_live_${Math.random().toString(36).substr(2, 32)}`,
      'Content-Type': 'application/json'
    });
  }, []);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const regenerateApiKey = () => {
    const newKey = `sk_live_${Math.random().toString(36).substr(2, 32)}`;
    setApiKey(newKey);
    setTestHeaders(prev => ({
      ...prev,
      'Authorization': `Bearer ${newKey}`
    }));
  };

  const handleTestAPI = async () => {
    setLoading(true);
    setTestResponse('');
    
    // Simulate API call with different responses based on endpoint
    setTimeout(() => {
      let response;
      switch (selectedAPI.id) {
        case 'currency-api':
          response = {
            success: true,
            data: {
              from: testParams.from || 'USD',
              to: testParams.to || 'EUR',
              rate: 0.85,
              amount: parseInt(testParams.amount) || 100,
              converted: (parseInt(testParams.amount) || 100) * 0.85,
              timestamp: new Date().toISOString()
            }
          };
          break;
        case 'commodities-api':
          response = {
            success: true,
            data: {
              symbol: testParams.symbol || 'gold',
              price: 1950.42,
              change: 12.50,
              change_percent: 0.65,
              timestamp: new Date().toISOString(),
              unit: 'USD per ounce'
            }
          };
          break;
        default:
          response = {
            success: true,
            data: {
              message: 'API call successful',
              timestamp: new Date().toISOString(),
              endpoint: selectedAPI.endpoint
            }
          };
      }
      
      setTestResponse(JSON.stringify(response, null, 2));
      setLoading(false);
    }, 1500);
  };

  const handleParamChange = (paramName: string, value: string) => {
    setTestParams(prev => ({
      ...prev,
      [paramName]: value
    }));
  };

  const handleHeaderChange = (headerName: string, value: string) => {
    setTestHeaders(prev => ({
      ...prev,
      [headerName]: value
    }));
  };

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const stats = [
    { icon: FaRocket, label: apiContent.stats.callsToday, value: '1,247' },
    { icon: FaChartLine, label: apiContent.stats.successRate, value: '99.9%' },
    { icon: FaShieldAlt, label: apiContent.stats.uptime, value: '100%' },
    { icon: FaHistory, label: apiContent.stats.responseTime, value: '120ms' },
    { icon: FaUser, label: apiContent.stats.activeUsers, value: '4,892' },
    { icon: FaDatabase, label: apiContent.stats.dataPoints, value: '2.4M' }
  ];

  const quickActions = [
    { icon: FaBook, label: apiContent.quickActions.documentation },
    { icon: FaCog, label: apiContent.quickActions.settings },
    { icon: FaHistory, label: apiContent.quickActions.history },
    { icon: FaTerminal, label: apiContent.quickActions.examples },
    { icon: FaServer, label: apiContent.quickActions.status }
  ];

  const apiCategories = [
    { icon: FaGlobe, name: 'Financial', count: 3 },
    { icon: FaUser, name: 'User', count: 1 },
    { icon: FaDatabase, name: 'Data', count: 2 },
    { icon: FaNetworkWired, name: 'Integration', count: 4 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30">
   
   
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-8"
        >
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm p-4 border border-gray-200/60"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-r from-blue-500 to-blue-600">
                    <IconComponent className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-medium">{stat.label}</p>
                    <p className="text-lg font-bold text-gray-900">{stat.value}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          {/* Left Sidebar */}
          <div className="xl:col-span-1 space-y-6">
            {/* API Categories */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm p-6 border border-gray-200/60">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">API Categories</h3>
              <div className="space-y-3">
                {apiCategories.map((category, index) => {
                  const IconComponent = category.icon;
                  return (
                    <motion.button
                      key={index}
                      whileHover={{ x: 4 }}
                      className="flex items-center justify-between w-full p-3 rounded-xl hover:bg-gray-50/80 transition-colors group"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                          <IconComponent className="w-4 h-4 text-blue-600" />
                        </div>
                        <span className="font-medium text-gray-700">{category.name}</span>
                      </div>
                      <span className="px-2 py-1 text-xs bg-gray-100 rounded-md text-gray-600">
                        {category.count}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* API List */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm p-6 border border-gray-200/60">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Available APIs</h3>
              <div className="space-y-2">
                {mockAPIs.map((api, index) => (
                  <motion.button
                    key={api.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => setSelectedAPI(api)}
                    className={`w-full text-left p-4 rounded-xl transition-all ${
                      selectedAPI.id === api.id 
                        ? 'bg-gradient-to-r from-blue-50 to-blue-100/50 border border-blue-200 shadow-sm' 
                        : 'hover:bg-gray-50/80 border border-transparent'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        selectedAPI.id === api.id ? 'bg-blue-500' : 'bg-gray-200'
                      }`}>
                        <FaTerminal className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 text-sm">{api.name}</h4>
                        <p className="text-xs text-gray-600 mt-1 line-clamp-2">{api.description}</p>
                        <div className="flex items-center space-x-2 mt-2">
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            api.method === 'GET' ? 'bg-green-100 text-green-800' :
                            api.method === 'POST' ? 'bg-blue-100 text-blue-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {api.method}
                          </span>
                          <span className="text-xs text-gray-500">{api.category}</span>
                        </div>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm p-6 border border-gray-200/60">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-3">
                {quickActions.map((action, index) => {
                  const IconComponent = action.icon;
                  return (
                    <motion.button
                      key={index}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex flex-col items-center p-3 rounded-xl bg-gray-50/80 hover:bg-white border border-gray-200/60 transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-gray-600 to-gray-700 flex items-center justify-center mb-2 group-hover:from-blue-500 group-hover:to-blue-600 transition-all">
                        <IconComponent className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-xs font-medium text-gray-700 text-center">{action.label}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="xl:col-span-3 space-y-6">
            {/* API Documentation & Testing */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-200/60 overflow-hidden">
              {/* API Header */}
              <div className="p-6 border-b border-gray-200/60 bg-gradient-to-r from-gray-50 to-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{selectedAPI.name}</h2>
                    <p className="text-gray-600 mt-1">{selectedAPI.description}</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800 border border-green-200">
                      {selectedAPI.method}
                    </span>
                    <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 border border-blue-200">
                      {selectedAPI.category}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Endpoint */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <FaNetworkWired className="w-4 h-4 mr-2 text-blue-500" />
                    Endpoint
                  </h4>
                  <div className="bg-gray-900 rounded-xl p-4 border border-gray-700">
                    <code className="text-green-400 font-mono text-sm flex items-center">
                      <span className="text-blue-300 mr-3">{selectedAPI.method}</span>
                      https://api.{websiteInfo.name}.com{selectedAPI.endpoint}
                    </code>
                  </div>
                </div>

                {/* Parameters Section */}
                <div className="border border-gray-200/60 rounded-xl overflow-hidden">
                  <button
                    onClick={() => toggleSection('parameters')}
                    className="w-full flex items-center justify-between p-4 bg-gray-50/80 hover:bg-gray-100/80 transition-colors"
                  >
                    <h4 className="font-semibold text-gray-900 flex items-center">
                      <FaCog className="w-4 h-4 mr-2 text-blue-500" />
                      {apiContent.testing.parameters}
                    </h4>
                    {expandedSections.parameters ? <FaCompress className="w-4 h-4 text-gray-500" /> : <FaExpand className="w-4 h-4 text-gray-500" />}
                  </button>
                  
                  <AnimatePresence>
                    {expandedSections.parameters && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="p-4 space-y-4">
                          {selectedAPI.parameters.map((param, index) => (
                            <div key={index} className="flex items-start space-x-4 p-4 bg-white rounded-lg border border-gray-200/60">
                              <span className={`px-2 py-1 rounded text-xs font-medium flex-shrink-0 ${
                                param.required ? 'bg-red-100 text-red-800 border border-red-200' : 'bg-gray-100 text-gray-800 border border-gray-200'
                              }`}>
                                {param.required ? 'REQUIRED' : 'OPTIONAL'}
                              </span>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center space-x-3 mb-2">
                                  <code className="font-mono text-sm text-gray-900 bg-gray-100 px-2 py-1 rounded">
                                    {param.name}
                                  </code>
                                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{param.type}</span>
                                </div>
                                <p className="text-sm text-gray-600 mb-2">{param.description}</p>
                                <div className="flex items-center space-x-2 text-xs text-gray-500">
                                  <span>Example:</span>
                                  <code className="bg-gray-100 px-2 py-1 rounded">{param.example}</code>
                                </div>
                              </div>
                              <input
                                type="text"
                                placeholder={param.example}
                                onChange={(e) => handleParamChange(param.name, e.target.value)}
                                className="flex-shrink-0 w-48 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                              />
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Headers Section */}
                <div className="border border-gray-200/60 rounded-xl overflow-hidden">
                  <button
                    onClick={() => toggleSection('headers')}
                    className="w-full flex items-center justify-between p-4 bg-gray-50/80 hover:bg-gray-100/80 transition-colors"
                  >
                    <h4 className="font-semibold text-gray-900 flex items-center">
                      <FaShieldAlt className="w-4 h-4 mr-2 text-green-500" />
                      {apiContent.testing.headers}
                    </h4>
                    {expandedSections.headers ? <FaCompress className="w-4 h-4 text-gray-500" /> : <FaExpand className="w-4 h-4 text-gray-500" />}
                  </button>
                  
                  <AnimatePresence>
                    {expandedSections.headers && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="p-4 space-y-3">
                          {Object.entries(testHeaders).map(([key, value], index) => (
                            <div key={index} className="flex items-center space-x-4">
                              <code className="w-32 font-mono text-sm text-gray-700 bg-gray-100 px-3 py-2 rounded-lg border">
                                {key}
                              </code>
                              <input
                                type={key.includes('Authorization') && !showApiKey ? 'password' : 'text'}
                                onChange={(e) => handleHeaderChange(key, e.target.value)}
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-mono"
                              />
                              {key.includes('Authorization') && (
                                <button
                                  onClick={() => setShowApiKey(!showApiKey)}
                                  className="p-2 text-gray-500 hover:text-gray-700"
                                >
                                  {showApiKey ? <FaEyeSlash className="w-4 h-4" /> : <FaEye className="w-4 h-4" />}
                                </button>
                              )}
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Example Code */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <FaTerminal className="w-4 h-4 mr-2 text-purple-500" />
                    Example Request
                  </h4>
                  <div className="bg-gray-900 rounded-xl p-4 border border-gray-700 relative">
                    <button
                      onClick={() => copyToClipboard(selectedAPI.example)}
                      className="absolute top-3 right-3 px-3 py-1 bg-gray-700 hover:bg-gray-600 rounded-lg text-gray-300 text-sm font-medium transition-colors"
                    >
                      {copied ? 'Copied!' : 'Copy'}
                    </button>
                    <pre className="text-gray-300 text-sm overflow-x-auto">
                      <code>{selectedAPI.example}</code>
                    </pre>
                  </div>
                </div>

                {/* Test API Section */}
                <div className="border-t border-gray-200/60 pt-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-gray-900 flex items-center">
                      <FaPlay className="w-5 h-5 mr-2 text-green-500" />
                      {apiContent.testing.title}
                    </h3>
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={handleTestAPI}
                        disabled={loading}
                        className="flex items-center space-x-2 px-6 py-3 rounded-xl text-white font-medium transition-all disabled:opacity-50 hover:shadow-lg"
                        style={{ backgroundColor: colors.primaryColor1 }}
                      >
                        <FaPlay className="w-4 h-4" />
                        <span>{loading ? apiContent.testing.loading : apiContent.testing.tryButton}</span>
                      </button>
                      
                      <button
                        onClick={() => {
                          setTestParams({});
                          setTestResponse('');
                        }}
                        className="px-6 py-3 rounded-xl border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                      >
                        {apiContent.testing.clearButton}
                      </button>
                    </div>
                  </div>

                  {/* Response Section */}
                  {testResponse && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="border border-gray-200/60 rounded-xl overflow-hidden"
                    >
                      <button
                        onClick={() => toggleSection('response')}
                        className="w-full flex items-center justify-between p-4 bg-green-50/80 hover:bg-green-100/80 transition-colors"
                      >
                        <h4 className="font-semibold text-gray-900 flex items-center">
                          <FaCheck className="w-4 h-4 mr-2 text-green-500" />
                          {apiContent.testing.response}
                        </h4>
                        {expandedSections.response ? <FaCompress className="w-4 h-4 text-gray-500" /> : <FaExpand className="w-4 h-4 text-gray-500" />}
                      </button>
                      
                      <AnimatePresence>
                        {expandedSections.response && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <div className="p-4 bg-gray-900">
                              <pre className="text-green-400 text-sm overflow-x-auto">
                                <code>{testResponse}</code>
                              </pre>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>

            {/* API Key Management */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm p-6 border border-gray-200/60">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <FaKey className="w-5 h-5 mr-2 text-yellow-500" />
                  {apiContent.apiKey.title}
                </h3>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setShowApiKey(!showApiKey)}
                    className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors"
                  >
                    {showApiKey ? <FaEyeSlash className="w-4 h-4" /> : <FaEye className="w-4 h-4" />}
                    <span>{showApiKey ? apiContent.apiKey.hide : apiContent.apiKey.show}</span>
                  </button>
                  <button
                    onClick={regenerateApiKey}
                    className="flex items-center space-x-2 px-4 py-2 text-sm bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
                  >
                    <FaSync className="w-4 h-4" />
                    <span>{apiContent.apiKey.regenerate}</span>
                  </button>
                </div>
              </div>
              
              <p className="text-gray-600 text-sm mb-4">{apiContent.apiKey.description}</p>
              
              <div className="flex items-center space-x-3 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl border border-yellow-200">
                <code className="flex-1 font-mono text-sm text-gray-800 truncate bg-white/80 px-4 py-3 rounded-lg border">
                  {showApiKey ? apiKey : '•'.repeat(40)}
                </code>
                <button
                  onClick={() => copyToClipboard(apiKey)}
                  className="flex items-center space-x-2 px-4 py-3 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg transition-colors"
                >
                  {copied ? <FaCheck className="w-4 h-4" /> : <FaCopy className="w-4 h-4" />}
                  <span>{copied ? apiContent.apiKey.copied : 'Copy'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default APIPage;