import React, { useState } from 'react';
import './images.css';

const initialImages = [
  {
    id: 1,
    title: 'Mountain View',
    url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 2,
    title: 'City Lights',
    url: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 3,
    title: 'Forest Path',
    url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=400&q=80'
  }
];

const Images = () => {
  const [images, setImages] = useState(initialImages);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', url: '' });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleAddImage = (e) => {
    e.preventDefault();
    if (!form.title || !form.url) return;
    const newImage = {
      id: images.length + 1,
      title: form.title,
      url: form.url
    };
    setImages([newImage, ...images]);
    setForm({ title: '', url: '' });
    setShowForm(false);
  };

  return (
    <div className="images-container">
      <div className="images-header">
        <h2 className="images-title">Images</h2>
        <button className="add-image-btn" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : 'Add Image'}
        </button>
      </div>
      {showForm && (
        <form className="add-image-form" onSubmit={handleAddImage}>
          <input
            type="text"
            name="title"
            placeholder="Image Title"
            value={form.title}
            onChange={handleInputChange}
            required
          />
          <input
            type="text"
            name="url"
            placeholder="Image URL"
            value={form.url}
            onChange={handleInputChange}
            required
          />
          <button type="submit">Add</button>
        </form>
      )}
      <div className="images-grid">
        {images.map(image => (
          <div className="image-card" key={image.id}>
            <img src={image.url} alt={image.title} className="image-thumb" />
            <div className="image-title">{image.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Images;
