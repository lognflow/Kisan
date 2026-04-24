import React, { useState, useEffect } from 'react';
import api from '../api';

function Community() {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState('');
  const [commentInputs, setCommentInputs] = useState({});

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await api.get('community/posts/');
      setPosts(response.data);
    } catch (error) {
      console.error("Error fetching posts", error);
    }
  };

  const handlePostSubmit = async (e) => {
    e.preventDefault();
    if (!newPost.trim()) return;

    try {
      await api.post('community/posts/', { content: newPost });
      setNewPost('');
      fetchPosts();
    } catch (error) {
      console.error("Error creating post", error);
    }
  };

  const handleCommentChange = (postId, value) => {
    setCommentInputs({ ...commentInputs, [postId]: value });
  };

  const handleCommentSubmit = async (e, postId) => {
    e.preventDefault();
    const content = commentInputs[postId];
    if (!content || !content.trim()) return;

    try {
      await api.post('community/comments/', { post: postId, content: content });
      setCommentInputs({ ...commentInputs, [postId]: '' });
      fetchPosts(); // Refresh posts to show new comment
    } catch (error) {
      console.error("Error creating comment", error);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2 className="auth-title" style={{ textAlign: 'left', margin: 0 }}>Community Forum</h2>
      </div>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Connect with other farmers, ask questions, and share knowledge.</p>
      
      <div className="glass-panel" style={{ width: '100%', maxWidth: 'none', marginBottom: '2rem' }}>
        <form onSubmit={handlePostSubmit}>
          <div className="form-group">
            <textarea 
              className="form-input" 
              rows="3" 
              placeholder="What's on your mind? Ask a question or share advice..."
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              required
              style={{ resize: 'vertical' }}
            />
          </div>
          <button type="submit" className="btn-primary" style={{ width: 'auto' }}>Post Update</button>
        </form>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {posts.map(post => (
          <div key={post.id} className="glass-panel" style={{ width: '100%', maxWidth: 'none', padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <strong style={{ color: 'var(--text-primary)' }}>{post.author_name || post.author_username}</strong>
              <small style={{ color: 'var(--text-secondary)' }}>{new Date(post.created_at).toLocaleString()}</small>
            </div>
            <p style={{ color: 'var(--text-primary)', whiteSpace: 'pre-wrap' }}>{post.content}</p>
            
            {post.comments && post.comments.length > 0 && (
              <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #e2e8f0' }}>
                <h4 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Comments</h4>
                {post.comments.map(comment => (
                  <div key={comment.id} style={{ marginBottom: '0.5rem', background: '#f8fafc', padding: '0.75rem', borderRadius: '6px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <strong style={{ fontSize: '0.85rem' }}>{comment.author_name || comment.author_username}</strong>
                      <small style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>{new Date(comment.created_at).toLocaleString()}</small>
                    </div>
                    <p style={{ fontSize: '0.9rem', margin: '0.25rem 0 0 0' }}>{comment.content}</p>
                  </div>
                ))}
              </div>
            )}
            
            {/* Add Comment input */}
            <form onSubmit={(e) => handleCommentSubmit(e, post.id)} style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Write a comment..." 
                value={commentInputs[post.id] || ''}
                onChange={(e) => handleCommentChange(post.id, e.target.value)}
                style={{ padding: '0.5rem' }}
              />
              <button type="submit" className="btn-primary" style={{ width: 'auto', padding: '0.5rem 1rem' }}>Reply</button>
            </form>
          </div>
        ))}
        {posts.length === 0 && (
          <div style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '2rem' }}>
            No posts yet. Be the first to start a discussion!
          </div>
        )}
      </div>
    </div>
  );
}

export default Community;
