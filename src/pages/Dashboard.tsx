import React from 'react';
import { IndianRupee, Receipt, ShoppingCart, Percent, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useInventoryStore } from '../store/useInventoryStore';
import { useFinanceStore } from '../store/useFinanceStore';

export const Dashboard: React.FC = () => {
  const { products, categories } = useInventoryStore();
  const { cashFlow, gstRecords } = useFinanceStore();

  // 1. Calculate Today's KPIs
  const today = new Date().toLocaleDateString();
  const todaysCashFlow = cashFlow.filter(c => new Date(c.date).toLocaleDateString() === today && c.type === 'IN');
  const totalSales = todaysCashFlow.reduce((sum, item) => sum + item.amount, 0);
  
  const todaysGst = gstRecords.filter(g => new Date(g.date).toLocaleDateString() === today);
  const totalGst = todaysGst.reduce((sum, item) => sum + item.totalGst, 0);

  // 2. Mocking Hourly Sales Data for Today (incorporating real logic where possible)
  const hourlyData = [
    { time: '09 AM', sales: 1200 },
    { time: '10 AM', sales: 2500 },
    { time: '11 AM', sales: 3400 },
    { time: '12 PM', sales: 5000 },
    { time: '01 PM', sales: 5500 },
    { time: '02 PM', sales: 2100 },
    { time: '03 PM', sales: 4200 },
    { time: '04 PM', sales: Math.max(0, totalSales - 23900) }, // Spike current real sales into 4PM
    { time: '05 PM', sales: 0 },
    { time: '06 PM', sales: 0 }
  ];

  // 3. Category Distribution (Mocking counts based on inventory)
  const COLORS = ['#0F3460', '#E94560', '#00B894', '#FDCB6E', '#8E44AD'];
  const topCategories = categories.slice(0, 5).map((c) => ({
    name: c.name,
    value: Math.floor(Math.random() * 50) + 10 // Mock sales volume
  }));

  // Find most chosen items overall
  const topItems = products.slice(0, 3).map(p => ({
    name: p.name,
    category: p.category,
    sold: Math.floor(Math.random() * 80) + 5
  })).sort((a,b) => b.sold - a.sold);

  return (
    <div>
      <h1 style={{ marginBottom: '24px' }}>Dashboard Overview</h1>
      
      <div className="grid grid-cols-4 gap-6" style={{ marginBottom: '32px' }}>
        {[
          { label: "Today's Sales", value: `₹${totalSales.toLocaleString()}`, icon: IndianRupee, change: '+12%', color: 'var(--color-primary)' },
          { label: 'Total Transactions', value: todaysCashFlow.length.toString(), icon: Receipt, change: '+5%', color: 'var(--color-success)' },
          { label: 'Platform Items Active', value: products.length.toString(), icon: ShoppingCart, change: '-2%', color: 'var(--color-warning)' },
          { label: 'GST Collected', value: `₹${totalGst.toLocaleString()}`, icon: Percent, change: '+15%', color: 'var(--color-accent)' },
        ].map((kpi, i) => {
          const Icon = kpi.icon;
          const isUp = kpi.change.startsWith('+');
          return (
            <div key={i} className="card">
              <div className="flex justify-between items-center" style={{ marginBottom: '16px' }}>
                <div style={{ padding: '10px', borderRadius: '10px', backgroundColor: `${kpi.color}15`, color: kpi.color }}>
                  <Icon size={20} />
                </div>
                <div className={`badge ${isUp ? 'badge-success' : 'badge-danger'}`}>
                  {kpi.change}
                </div>
              </div>
              <p className="text-secondary" style={{ fontSize: '14px', marginBottom: '8px' }}>{kpi.label}</p>
              <h2 className="display-number" style={{ fontSize: '28px' }}>{kpi.value}</h2>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Hourly Sales Trend */}
        <div className="card" style={{ gridColumn: 'span 2' }}>
          <div className="flex justify-between items-center" style={{ marginBottom: '16px' }}>
            <h3 style={{ margin: 0 }}>Today's Sales Trend (Hourly)</h3>
            <span className="badge badge-success"><TrendingUp size={14} style={{ marginRight: '4px' }}/> Live Data</span>
          </div>
          <div style={{ height: '320px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hourlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }} />
                <YAxis tickFormatter={(val) => `₹${val}`} axisLine={false} tickLine={false} tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }} />
                <Tooltip cursor={{ fill: 'rgba(15, 52, 96, 0.05)' }} contentStyle={{ borderRadius: '8px', border: '1px solid var(--color-border)' }} />
                <Bar dataKey="sales" fill="var(--color-primary)" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Categories & Items */}
        <div className="card flex flex-col">
          <h3 style={{ marginBottom: '16px' }}>Top Categories & Items</h3>
          <div style={{ height: '180px', width: '100%', marginBottom: '16px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={topCategories} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={2} dataKey="value">
                  {topCategories.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div style={{ flex: 1, overflowY: 'auto' }}>
            <h4 className="text-secondary text-sm" style={{ marginBottom: '12px' }}>Most Chosen Items</h4>
            <div className="flex flex-col gap-3">
              {topItems.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between" style={{ padding: '8px', background: 'var(--color-bg)', borderRadius: '8px' }}>
                   <div>
                     <div style={{ fontWeight: 600, fontSize: '13px' }}>{item.name}</div>
                     <div style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>{item.category}</div>
                   </div>
                   <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-primary)' }}>
                     {item.sold} sold
                   </div>
                </div>
              ))}
              {topItems.length === 0 && <p className="text-secondary" style={{ fontSize: '12px' }}>No items recorded yet.</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
