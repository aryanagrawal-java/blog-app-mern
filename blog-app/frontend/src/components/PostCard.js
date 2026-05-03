import React from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function PostCard({ post, onDelete }) {
  const navigate = useNavigate();

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await axios.delete(`/api/posts/${post._id}`);
        onDelete(post._id);
      } catch (error) {
        alert('Error deleting post');
      }
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="card post-card h-100">
      <div className="card-body d-flex flex-column">
        <div className="mb-2">
          <span className="badge bg-secondary badge-category me-2">{post.category}</span>
          <small className="text-muted">{formatDate(post.createdAt)}</small>
        </div>
        <h5 className="card-title fw-bold">{post.title}</h5>
        <p className="card-text text-muted post-content-preview flex-grow-1">{post.content}</p>
        <p className="card-text">
          <small className="text-muted">By <strong>{post.author}</strong></small>
        </p>
        <div className="d-flex gap-2 mt-2">
          <button
            className="btn btn-primary btn-sm"
            onClick={() => navigate(`/post/${post._id}`)}
          >
            Read More
          </button>
          <button
            className="btn btn-outline-secondary btn-sm"
            onClick={() => navigate(`/edit/${post._id}`)}
          >
            Edit
          </button>
          <button className="btn btn-outline-danger btn-sm" onClick={handleDelete}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default PostCard;
