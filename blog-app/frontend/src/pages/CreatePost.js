import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const CATEGORIES = ['General', 'Technology', 'Travel', 'Food', 'Health', 'Education', 'Other'];

function CreatePost() {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    author: '',
    category: 'General',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { title, content, author } = formData;
    if (!title.trim() || !content.trim() || !author.trim()) {
      setError('Title, Content and Author are required.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await axios.post('/api/posts', formData);
      navigate('/');
    } catch (err) {
      setError('Error creating post. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-8">
        <div className="card shadow-sm border-0">
          <div className="card-body p-4">
            <h3 className="card-title mb-4 fw-bold">Create New Post</h3>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Title *</label>
                <input
                  type="text"
                  className="form-control"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter post title"
                />
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Author *</label>
                <input
                  type="text"
                  className="form-control"
                  name="author"
                  value={formData.author}
                  onChange={handleChange}
                  placeholder="Your name"
                />
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Category</label>
                <select
                  className="form-select"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="mb-4">
                <label className="form-label fw-semibold">Content *</label>
                <textarea
                  className="form-control"
                  name="content"
                  rows="8"
                  value={formData.content}
                  onChange={handleChange}
                  placeholder="Write your blog post here..."
                />
              </div>
              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? 'Publishing...' : 'Publish Post'}
                </button>
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => navigate('/')}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreatePost;
