import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import CommentSection from '../components/CommentSection';

function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await axios.get(`/api/posts/${id}`);
        setPost(res.data);
      } catch (err) {
        console.error('Error fetching post');
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id]);

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="text-center py-5">
        <h4>Post not found.</h4>
        <button className="btn btn-primary mt-3" onClick={() => navigate('/')}>Go Home</button>
      </div>
    );
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-8">
        <button className="btn btn-outline-secondary mb-4" onClick={() => navigate('/')}>
          ← Back to Posts
        </button>
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <span className="badge bg-secondary mb-2">{post.category}</span>
            <h2 className="fw-bold mb-2">{post.title}</h2>
            <p className="text-muted mb-4">
              By <strong>{post.author}</strong> · {formatDate(post.createdAt)}
            </p>
            <hr />
            <p className="mt-4" style={{ lineHeight: '1.8', whiteSpace: 'pre-line' }}>
              {post.content}
            </p>
          </div>
        </div>
        <CommentSection postId={id} />
      </div>
    </div>
  );
}

export default PostDetail;
