import React, { useState } from 'react';
import axios from 'axios';

const CreatePost = ({ onPostCreated }) => {
  const [text, setText] = useState('');
  const [msg, setMsg] = useState('');

  const handlePost = () => {
    if (!text.trim()) return setMsg('Post text is required');

    navigator.geolocation.getCurrentPosition(async (position) => {
      const { latitude, longitude } = position.coords;

      try {
        const res = await axios.post('https://location-app-2.onrender.com/api/posts', {
          text,
          location: {
            coordinates: [longitude, latitude]
          }
        });

        setMsg('✅ Post created!');
        setText('');
        if (onPostCreated) onPostCreated(); // Refresh list
      } catch (err) {
        console.error(err);
        setMsg('❌ Failed to post');
      }
    }, () => {
      setMsg('❌ Location permission denied');
    });
  };

  return (
    <div>
      <h2>Create Post</h2>
      <textarea
        rows="3"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="What's happening?"
      />
      <br />
      <button onClick={handlePost}>Post</button>
      <p>{msg}</p>
    </div>
  );
};

export default CreatePost;
