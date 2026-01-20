
import React from 'react';

const Analytics: React.FC = () => {
  const data = [
    { name: "Robert Fox", date: "2024-10-01", amount: "$130,000", status: "Pending", avatar: "https://i.pravatar.cc/150?u=robert" },
    { name: "Leslie Alexander", date: "2024-11-02", amount: "$420,000", status: "Approved", avatar: "https://i.pravatar.cc/150?u=leslie" },
    { name: "Guy Hawkins", date: "2025-10-08", amount: "$220,000", status: "Approved", avatar: "https://i.pravatar.cc/150?u=guy" },
    { name: "Jacob Jones", date: "2024-09-06", amount: "$360,000", status: "Pending", avatar: "https://i.pravatar.cc/150?u=jacob" }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
             <div className="w-1.5 h-6 bg-pink-500 rounded-full"></div>
             <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Growth Gear</span>
          </div>
          <h2 className="text-4xl font-extrabold mb-6 tracking-tight">Advanced analytics & reporting</h2>
          <p className="text-gray-500 max-w-2xl mx-auto font-medium leading-relaxed">Get deep insights into your campaign performance and ROI with real-time tracking.</p>
        </div>

        <div className="ui-mockup bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-xl max-w-5xl mx-auto">
          <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-white">
             <h4 className="font-bold text-gray-800 text-sm md:text-base">Recent Campaign Performance</h4>
             <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                <div className="w-2 h-2 rounded-full bg-red-400"></div>
             </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-[10px] uppercase font-bold text-gray-400 tracking-widest border-b border-gray-100">
                  <th className="px-6 py-4">Sender Name</th>
                  <th className="px-6 py-4">Date Sent</th>
                  <th className="px-6 py-4">Pipe Value</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 bg-white">
                {data.map((row, i) => (
                  <tr key={i} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-6 py-4 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 border border-gray-100 bg-gray-100 shadow-sm">
                        <img 
                          src={row.avatar} 
                          alt={row.name} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="font-bold text-sm text-gray-800 group-hover:text-indigo-600 transition-colors whitespace-nowrap">{row.name}</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 font-medium whitespace-nowrap">{row.date}</td>
                    <td className="px-6 py-4 text-sm font-bold text-indigo-600 whitespace-nowrap">{row.amount}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider inline-block whitespace-nowrap ${row.status === 'Approved' ? 'bg-green-100 text-green-700' : 'bg-pink-100 text-pink-700'}`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Analytics;
