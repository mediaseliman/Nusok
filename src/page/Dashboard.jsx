import React from 'react';
import StatCard from '../components/Statcard';
import { CircleDollarSign, Users, Briefcase, Building } from 'lucide-react';
import AnalyticsChart from '../components/AnalyticsChart';
import StickyHeadTable from '../components/RecentBookingTable';

export default function Dashboard() {
  const kpiData = [
    { themeColor: 'green', badge: '+12.5%', icon: CircleDollarSign, label: 'إجمالي الإيرادات', value: '45,280', unit: 'ريال' },
    { themeColor: 'blue', badge: '342 معتمر', icon: Users, label: 'المعتمرين الحاليين', value: '1,240', unit: 'شخص' },
    { themeColor: 'orange', badge: '12 متاح', icon: Briefcase, label: 'باقات العمرة', value: '24', unit: 'باقة' },
    { themeColor: 'purple', badge: '85% إشغال', icon: Building, label: 'الفنادق المتعاقدة', value: '18', unit: 'فندق' },
  ];

  return (
    <div className="p-6" dir="rtl">
      {/* منطقة الكروت - باستخدام Grid للاستجابة */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4  lg:gap-8 sm:gap-10 gap-5">
        {kpiData.map((data, index) => (
          <StatCard
            key={index}
            themeColor={data.themeColor}
            badge={data.badge}
            icon={data.icon}
            label={data.label}
            value={data.value}
            unit={data.unit}
          />
        ))}
      </div>

      {/* منطقة الرسم البياني */}
      <div className="mt-8">
        <AnalyticsChart />
      </div>

      {/* منطقة الجدول */}
      <div className="mt-12">
        <StickyHeadTable />
      </div>
    </div>
  );
}