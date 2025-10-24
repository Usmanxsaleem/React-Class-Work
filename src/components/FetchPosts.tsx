import React, { useEffect, useState } from "react";

interface Post {
  id: number;
  title: string;
  body: string;
}

const FetchPosts = () => {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    // Function to call the API
    const fetchPosts = async () => {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data = await response.json();
      setPosts(data.slice(0, 5)); // only show first 5 posts
    };

    fetchPosts();
  }, []); 
  return (
    <div className="container mt-4">
      <h2>📘 Latest Posts</h2>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <strong>{post.title}</strong>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FetchPosts;
