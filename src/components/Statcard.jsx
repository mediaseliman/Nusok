import React from 'react';

const StatCard = ({ icon: IconComponent, label, value, unit, badge, themeColor = 'green' }) => {
  
  // تعريف الخرائط (Maps) للألوان - لضمان أن Tailwind يتعرف على الكلاسات
  const themeStyles = {
    green: { bg: 'bg-green-100', text: 'text-green-600' },
    blue: { bg: 'bg-blue-100', text: 'text-blue-600' },
    orange: { bg: 'bg-orange-100', text: 'text-orange-600' },
    purple: { bg: 'bg-purple-100', text: 'text-purple-600' },
  };

  const theme = themeStyles[themeColor] || themeStyles.green;

  return (
    <div className="bg-[#e0e1d9] p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between h-44 w-68 transition-transform duration-200 hover:scale-105 dir-rtl">
      
      {/* Header Row */}
      <div className="flex justify-between items-center">
        {/* Icon Wrapper */}
        <div className={`p-2 rounded-lg ${theme.bg}`}>
          {IconComponent && <IconComponent className={`w-6 h-6 ${theme.text}`} strokeWidth={2} />}
        </div>
        
        {/* Badge */}
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${theme.bg} ${theme.text}`}>
          {badge}
        </span>
      </div>

      {/* Content Body */}
      <div className="text-right mt-4">
        <p className="text-sm font-semibold text-gray-500 mb-1">{label}</p>
        <p className="text-2xl font-black text-slate-800">
          {value}
          {unit && <span className="text-sm font-normal text-gray-400 mr-1">{unit}</span>}
        </p>
      </div>
      
    </div>
  );
};

export default StatCard;