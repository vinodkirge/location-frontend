import React, { useState } from 'react';
import CreatePost from './CreatePost';
import PostFeed from './PostFeed';

function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div style={{ maxWidth: 600, margin: 'auto' }}>
      <h1>🗺️ Mini Twitter with Location</h1>
      <CreatePost onPostCreated={() => setRefreshKey(prev => prev + 1)} />
      <hr />
      <PostFeed refresh={refreshKey} />
    </div>
  );
}

export default App;
