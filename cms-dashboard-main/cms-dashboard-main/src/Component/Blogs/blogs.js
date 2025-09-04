import React from 'react';
import './blogs.css';

const blogsData = [
  {
    id: 1,
    title: 'How to Build a React Dashboard',
    author: 'Jane Doe',
    date: '2024-06-01',
    summary: 'Learn how to create a modern dashboard using React and best practices for UI/UX.'
  },
  {
    id: 2,
    title: 'Understanding React Hooks',
    author: 'John Smith',
    date: '2024-05-20',
    summary: 'A deep dive into React Hooks and how they simplify state management in functional components.'
  },
  {
    id: 3,
    title: 'Styling in React: CSS-in-JS vs. CSS Modules',
    author: 'Emily Clark',
    date: '2024-05-10',
    summary: 'Explore different styling approaches in React and their pros and cons.'
  },
  {
    id: 4,
    title: 'React Performance Optimization',
    author: 'Michael Lee',
    date: '2024-04-28',
    summary: 'Tips and tricks to make your React apps faster and more efficient.'
  },
  {
    id: 5,
    title: 'Deploying React Apps Easily',
    author: 'Sara Kim',
    date: '2024-04-15',
    summary: 'A step-by-step guide to deploying React applications to popular hosting platforms.'
  },
  {
    id: 6,
    title: 'React vs. Angular: A Comparison',
    author: 'David Brown',
    date: '2024-03-30',
    summary: 'Comparing two of the most popular front-end frameworks in 2024.'
  }
];

const Blogs = () => {
  return (
    <div className="blogs-container">
      <h2 className="blogs-title">Blogs/News</h2>
      <div className="blogs-grid">
        {blogsData.map(blog => (
          <div className="blog-card" key={blog.id}>
            <h3 className="blog-title">{blog.title}</h3>
            <div className="blog-meta">By {blog.author} | {blog.date}</div>
            <p className="blog-summary">{blog.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blogs;
