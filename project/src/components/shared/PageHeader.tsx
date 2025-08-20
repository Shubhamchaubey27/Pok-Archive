import React from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  backgroundImage: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, backgroundImage }) => {
  return (
    <div className="relative py-24 sm:py-32">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: `url('${backgroundImage}')`, 
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-blue-900/80"></div>
      </div>
      
      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl font-bold font-serif text-white mb-4">
          {title}
        </h1>
        {subtitle && (
          <p className="max-w-2xl mx-auto text-xl text-gray-200">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};

export default PageHeader;