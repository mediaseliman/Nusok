import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'رجب', bookings: 120 },
  { name: 'شعبان', bookings: 200 },
  { name: 'رمضان', bookings: 850 },
  { name: 'شوال', bookings: 150 },
  { name: 'ذو القعدة', bookings: 300 },
  { name: 'ذو الحجة', bookings: 980 },
  { name: 'محرم', bookings: 220 },
];

const AnalyticsChart = () => {
  return (
    <div className="bg-[#e0e1d9] p-6 rounded-xl shadow-xl/20 border-none  ">
      <h3 className="text-lg font-bold text-gray-800 mb-4">الإحصائيات الشهرية</h3>
      <></>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <AreaChart data={data} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2ab979" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#84f3ab" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#2c2f2d', fontSize: 14 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#2c2f2d', fontSize: 14 }} />
            <Tooltip
              contentStyle={{
                borderRadius: '8px',
                borderColor: '#141414',
                fontFamily: 'Tajawal',
              }}
              labelStyle={{ fontWeight: 'bold', color: '#1B4332' }}
            />
            <Area 
              type="monotone" 
              dataKey="bookings" 
              stroke="#406647" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorBookings)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AnalyticsChart;