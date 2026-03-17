import React from 'react';
import { Search, Plus } from 'lucide-react';

const Dashboard = () => {
  return (
    <div className="bg-[#F9FAFB] min-h-screen p-8 font-sans" dir="rtl">
      <header className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-3xl font-bold text-[#1F2937]">إدارة باقات العمرة</h1>
            <p className="text-[#6B7280]">قم بإنشاء وتعديل الرحلات والخدمات المتوفرة لعملائك</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280]" size={20} />
              <input
                type="text"
                placeholder="بحث عن باقة..."
                className="bg-white border border-gray-300 rounded-full py-2 px-4 pl-10 focus:outline-none focus:ring-2 focus:ring-[#FF6600]"
              />
            </div>
            <button className="bg-[#FF6600] text-white font-bold py-2 px-6 rounded-full hover:bg-opacity-90 transition-colors">
              Add New Package
            </button>
          </div>
        </div>
        <nav className="flex gap-2">
          {['الكل', 'نشط', 'مسودة', 'باقات رمضان', 'VIP'].map((filter) => (
            <button
              key={filter}
              className="py-2 px-4 rounded-full text-sm font-medium text-[#6B7280] bg-white border border-gray-200 hover:bg-gray-100"
            >
              {filter}
            </button>
          ))}
        </nav>
      </header>

      <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Package Card Example */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1581622558668-b2e153dc0752?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Kaaba"
              className="w-full h-48 object-cover"
            />
            <span className="absolute top-2 right-2 bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
              Active
            </span>
          </div>
          <div className="p-6">
            <p className="text-2xl font-bold text-[#1F2937] mb-2">22,000 ريال</p>
            <h3 className="text-xl font-bold text-[#1F2937] mb-2">باقة العمرة المميزة</h3>
            <p className="text-[#6B7280] text-sm mb-4">
              رحلة إيمانية متكاملة تشمل إقامة فاخرة وخدمات حصرية.
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                5 stars hotel
              </span>
              <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                Private Transport
              </span>
            </div>
            <button className="w-full text-center text-[#FF6600] font-bold py-2 rounded-lg border-2 border-[#FF6600] hover:bg-[#FF6600] hover:text-white transition-colors">
              Edit Package
            </button>
          </div>
        </div>
        
        {/* Draft Package Card Example */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1604420054829-3a0680a7e44f?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Hotel"
              className="w-full h-48 object-cover"
            />
            <span className="absolute top-2 right-2 bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
              Draft
            </span>
          </div>
          <div className="p-6">
            <p className="text-2xl font-bold text-[#1F2937] mb-2">18,500 ريال</p>
            <h3 className="text-xl font-bold text-[#1F2937] mb-2">باقة رمضان الاقتصادية</h3>
            <p className="text-[#6B7280] text-sm mb-4">
              استمتع بأجواء رمضان في مكة بسعر مناسب.
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
               <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                3 stars hotel
              </span>
            </div>
            <button className="w-full text-center text-[#FF6600] font-bold py-2 rounded-lg border-2 border-[#FF6600] hover:bg-[#FF6600] hover:text-white transition-colors">
              Edit Package
            </button>
          </div>
        </div>

        {/* Empty State Card */}
        <div className="bg-white rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center h-full min-h-[300px] hover:border-[#FF6600] transition-colors">
          <div className="text-center">
            <Plus className="mx-auto text-gray-400" size={48} />
            <p className="mt-2 text-sm font-medium text-gray-600">Create New Package</p>
          </div>
        </div>
      </main>

      <footer className="flex justify-end mt-8">
        <nav className="flex items-center gap-2">
          <button className="py-1 px-3 rounded-md bg-white border border-gray-300 text-sm">1</button>
          <button className="py-1 px-3 rounded-md bg-white border border-gray-300 text-sm">2</button>
          <button className="py-1 px-3 rounded-md bg-white border border-gray-300 text-sm">3</button>
        </nav>
      </footer>
    </div>
  );
};

export default Dashboard;