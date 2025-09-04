import React from "react";
import { useState, useEffect } from "react";
import { getPosts } from "../services/postServices";
import { deletePost } from "../services/postServices";
import { updatePost } from "../services/postServices";
import PostForm from "./postForm";

export default function Post() {
  const [posts, setPosts] = useState([]);
  const [editingPost, setEditingPost] = useState(null);

  useEffect(() => {
    const response = getPosts()
      .then((result) => {
        setPosts(result.data);
      })
      .catch((err) => console.error(err));
  }, []);

  const handleDelete = (id) => {
    deletePost(id)
      .then((result) => {
        setPosts(posts.filter((post) => post.id !== id));
      })
      .catch((err) => console.error(err));
  };

  const startEditing = (post) => {
    setEditingPost(post);
  };

  return (
    <div>
      <h1>Posts</h1>
      <PostForm
        posts={posts}
        setPosts={setPosts}
        editingPost={editingPost}
        setEditingPost={setEditingPost}
      ></PostForm>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
            <button onClick={() => handleDelete(post)}>Delete Post</button>
            <button onClick={() => startEditing(post.id)}>Edit Post</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
