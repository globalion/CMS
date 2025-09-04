import React from 'react';
import { FaFileAlt, FaUsers, FaRegFileImage } from 'react-icons/fa';
import PageAnalytics from './PageAnalytics';

const pages = [
  { id: 1, title: 'Home' },
  { id: 2, title: 'About Us' },
  { id: 3, title: 'Contact' },
  { id: 4, title: 'Blog' }
];
const blogs = [
  { id: 1, title: 'How to Build a React Dashboard', date: '2024-06-01' },
  { id: 2, title: 'Understanding React Hooks', date: '2024-05-20' },
  { id: 3, title: 'Styling in React: CSS-in-JS vs. CSS Modules', date: '2024-05-10' },
  { id: 4, title: 'React Performance Optimization', date: '2024-04-28' },
  { id: 5, title: 'Deploying React Apps Easily', date: '2024-04-15' },
  { id: 6, title: 'React vs. Angular: A Comparison', date: '2024-03-30' }
];
const images = [
  { id: 1, title: 'Mountain View' },
  { id: 2, title: 'City Lights' },
  { id: 3, title: 'Forest Path' }
];

const statData = [
  {
    icon: <FaFileAlt className="text-white text-2xl" />,
    label: 'Total Pages',
    value: pages.length,
    sub: '↑ 12% from last month',
    color: 'bg-blue-500'
  },
  {
    icon: <FaFileAlt className="text-white text-2xl" />,
    label: 'Draft Pages',
    value: 3,
    sub: '— Same as last week',
    color: 'bg-gray-500'
  },
  {
    icon: <FaUsers className="text-white text-2xl" />,
    label: 'Team Members',
    value: 2,
    sub: '↑ 2 new this month',
    color: 'bg-green-500'
  },
  {
    icon: <FaRegFileImage className="text-white text-2xl" />,
    label: 'Media Files',
    value: images.length,
    sub: '↑ 34 new uploads',
    color: 'bg-red-500'
  }
];

const Home = () => {
  return (
    <div className="p-4 md:p-6 bg-gray-100 min-h-screen">
      {/* Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statData.map((stat, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl shadow-md p-4 flex flex-col items-start justify-between"
          >
            <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${stat.color}`}>
              {stat.icon}
            </div>
            <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
            <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
            <div className="text-sm text-gray-400 mt-1">{stat.sub}</div>
          </div>
        ))}
      </div>

      {/* <div className="home-bottom-row">
          <RecentUpdates />
          <QuickDraft />
        </div> */}

      {/* Analytics Section */}
      <div className="mt-8 bg-white rounded-xl shadow-md p-6">
        <PageAnalytics />
      </div>
    </div>
  );
};

export default Home;
