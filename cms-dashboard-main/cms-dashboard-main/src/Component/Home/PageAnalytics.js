import React from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

const data = [
  { name: 'Mon', views: 900, visitors: 700 },
  { name: 'Tue', views: 1100, visitors: 900 },
  { name: 'Wed', views: 1050, visitors: 850 },
  { name: 'Thu', views: 1500, visitors: 1200 },
  { name: 'Fri', views: 1400, visitors: 1150 },
  { name: 'Sat', views: 1000, visitors: 700 },
  { name: 'Sun', views: 950, visitors: 700 },
];

const PageAnalytics = () => (
  <div className="home-analytics">
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
      <div className="home-analytics-title">Page Analytics</div>
      <select className="home-analytics-dropdown" defaultValue="7">
        <option value="7">Last 7 days</option>
        <option value="30">Last 30 days</option>
      </select>
    </div>
    <div style={{ fontSize: 14, color: '#888', marginBottom: 8 }}>Page Views <span style={{ float: 'right' }}>Unique Visitors</span></div>
    <ResponsiveContainer width="100%" height={240}>
      <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#4285f4" stopOpacity={0.3}/>
            <stop offset="95%" stopColor="#4285f4" stopOpacity={0}/>
          </linearGradient>
          <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#26a69a" stopOpacity={0.3}/>
            <stop offset="95%" stopColor="#26a69a" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Area type="monotone" dataKey="views" stroke="#4285f4" fillOpacity={1} fill="url(#colorViews)" />
        <Area type="monotone" dataKey="visitors" stroke="#26a69a" fillOpacity={1} fill="url(#colorVisitors)" />
      </AreaChart>
    </ResponsiveContainer>
  </div>
);

export default PageAnalytics; 