import React, { useEffect, useState } from 'react';
import axios from 'axios';

const PostFeed = ({ refresh }) => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios.get('https://location-app-2.onrender.com/api/posts')
      .then(res => setPosts(res.data))
      .catch(err => console.error('Error fetching posts:', err));
  }, [refresh]);

  return (
    <div>
      <h2>📝 Recent Posts</h2>

      {posts.length === 0 ? (
        <p>No posts yet.</p>
      ) : (
        posts.map(post => (
          <div
            key={post._id}
            style={{
              border: '1px solid #ccc',
              borderRadius: '8px',
              padding: '12px',
              marginBottom: '16px',
              backgroundColor: '#f9f9f9'
            }}
          >
            <p style={{ fontSize: '16px', marginBottom: '8px' }}>
              <strong>{post.text}</strong>
            </p>

            <p style={{ fontSize: '14px', color: '#555' }}>
              📍{' '}
              <a
                href={`https://www.google.com/maps?q=${post.location.coordinates[1]},${post.location.coordinates[0]}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'underline', color: '#2a5bd7' }}
              >
                {post.location.address}
              </a>
            </p>

            <p style={{ fontSize: '12px', color: '#999' }}>
              {new Date(post.createdAt).toLocaleString()}
            </p>
          </div>
        ))
      )}
    </div>
  );
};

export default PostFeed;
