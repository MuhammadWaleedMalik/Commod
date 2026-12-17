import React, { useMemo, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { websiteInfo } from '../data/website/info';
import { colors } from '../data/colors/theme';
import { FaCartArrowDown } from "react-icons/fa6";
import { AiOutlineFileProtect } from "react-icons/ai";
import { FaRegHeart } from "react-icons/fa";

const LazyImage = lazy(() => import('../components/LazyImage'));

  // Feature icons configuration
const featureIcons = [FaCartArrowDown , AiOutlineFileProtect, FaRegHeart];

// Import language files
import enHome from '../data/text/en/home.json';
import zhHome from '../data/text/zh/home.json';
import jaHome from '../data/text/ja/home.json';
import esHome from '../data/text/es/home.json';

const languageMap = {
  en: enHome,
  zh: zhHome,
  ja: jaHome,
  es: esHome,
};

interface HomeContent {
  page1?: {
    title?: string;
    subtitle?: string;
    description?: string;
    cta1?: { text?: string; to?: string };
    cta2?: { text?: string; to?: string };
  };
  page2?: {
    title?: string;
    features?: Array<{
      icon?: string;
      title?: string;
      description?: string;
    }>;
  };
}

const Home: React.FC = () => {
  const { currentLanguage } = useLanguage();
  const defaultContent = languageMap.en as HomeContent;

  const pageContent = useMemo<HomeContent>(() => {
    return languageMap[currentLanguage?.code as keyof typeof languageMap] || defaultContent;
  }, [currentLanguage?.code]);

  return (
    <div className="overflow-x-hidden " style={{ backgroundColor: "#10223A" }}>
      {/* Page 1 - Header with Domain Sale Info */}
      <section className="flex items-center justify-center py-20 px-6 lg:px-8 bg-gradient-to-br from-[#10223A] to-[#4e5d6b]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
         
          {/* Right Side - Domain Sale Card */}
          <div className="order-2 lg:order-1">
            <div className="bg-white rounded-2xl shadow-2xl p-8 border-2" style={{ borderColor: colors.primaryColor1 }}>
              <div className="text-center mb-6">
                <div className="justify-self-auto px-1   py-1 rounded-full text-white font-bold mb-4" 
                     style={{ backgroundColor: colors.primaryColor1 }}>
                  Buy Now
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Premium</h3>
                <p className="text-gray-600 mb-4">Verified Domain</p>
                
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {websiteInfo.name}.com
                </div>
                
                <div className="flex justify-between items-center mb-6 py-4 border-t border-b border-gray-200">
                  <span className="text-gray-600">USD</span>
                  <span className="text-3xl font-bold" style={{ color: colors.primaryColor1 }}>
                    $800
                  </span>
                </div>

                <button className="w-full py-4 rounded-lg font-semibold text-white mb-4 transition-colors"
                        style={{ backgroundColor: colors.primaryColor1 }}>
                  Next
                </button>

                <div className="text-center">
                  <p className="text-gray-600 mb-2">Need help? Give us a call.</p>
                  <a href={`tel:${websiteInfo.phone}`} 
                     className="text-xl font-semibold hover:underline"
                     style={{ color: colors.primaryColor1 }}>
                    {websiteInfo.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>


           {/* Left Side - Main Content */}
          <div className="order-1 lg:order-2">
            <h1 className="text-4xl md:text-5xl lg:text-6xl  mb-6 text-white">
              {websiteInfo.name}.com - Premium Domain for Sale
            </h1>
        
        
          </div>

        </div>
      </section>

      {/* Page 2 - Features Grid */}
      <section className="py-20 px-6 lg:px-8 bg-[#D8EFEF]">
        <div className="max-w-7xl mx-auto">
         
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pageContent.page2?.features?.map((feature, index) => {
              const IconComponent = featureIcons[index];
              return (
                <div key={index} className="text-center p-8 rounded-xl bg-gray-50 hover:shadow-lg transition-shadow">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center"
                       style={{ backgroundColor: `${colors.primaryColor1}20` }}>
                    {IconComponent && (
                      <IconComponent 
                        className="w-10 h-10" 
                        style={{ color: colors.primaryColor1 }} 
                      />
                    )}
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-black">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;