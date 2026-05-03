import React, { useState, useEffect } from 'react';
import axios from 'axios';

function CommentSection({ postId }) {
  const [comments, setComments] = useState([]);
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchComments();
  }, [postId]);

  const fetchComments = async () => {
    try {
      const res = await axios.get(`/api/comments/${postId}`);
      setComments(res.data);
    } catch (err) {
      console.error('Error fetching comments');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) {
      setError('Both name and comment are required.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await axios.post(`/api/comments/${postId}`, { name, text });
      setComments([res.data, ...comments]);
      setName('');
      setText('');
    } catch (err) {
      setError('Error posting comment. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await axios.delete(`/api/comments/${commentId}`);
      setComments(comments.filter((c) => c._id !== commentId));
    } catch (err) {
      alert('Error deleting comment');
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
    <div className="mt-5">
      <h4 className="mb-4">💬 Comments ({comments.length})</h4>

      {/* Add Comment Form */}
      <div className="card mb-4 border-0 shadow-sm">
        <div className="card-body">
          <h6 className="card-title mb-3">Leave a Comment</h6>
          {error && <div className="alert alert-danger py-2">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <textarea
                className="form-control"
                rows="3"
                placeholder="Write your comment..."
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Posting...' : 'Post Comment'}
            </button>
          </form>
        </div>
      </div>

      {/* Comments List */}
      {comments.length === 0 ? (
        <p className="text-muted">No comments yet. Be the first to comment!</p>
      ) : (
        comments.map((comment) => (
          <div key={comment._id} className="comment-box d-flex justify-content-between align-items-start">
            <div>
              <strong>{comment.name}</strong>
              <small className="text-muted ms-2">{formatDate(comment.createdAt)}</small>
              <p className="mb-0 mt-1">{comment.text}</p>
            </div>
            <button
              className="btn btn-sm btn-outline-danger ms-3"
              onClick={() => handleDeleteComment(comment._id)}
            >
              ✕
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default CommentSection;
