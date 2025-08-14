import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import service from '../appwrite/config'; // your service for fetching posts
import authservice from '../appwrite/auth'; // for user info

function PostDetails() {
  const { id } = useParams(); // get post id from URL
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const postData = await service.getPost(id);
        if (!postData) {
          // if post not found, navigate back or show message
          alert('Post not found');
          return navigate('/');
        }
        setPost(postData);

        const currentUser = await authservice.getCurrentUser();
        setUser(currentUser);

        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    }
    fetchData();
  }, [id, navigate]);

  if (loading) return <p>Loading post details...</p>;
  if (!post) return <p>No post to show.</p>;

  return (
    <div className="p-4 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      <img
        src={service.getFileView(post.featuredImage)}
        alt={post.title}
        className="rounded-lg mb-4"
      />
      <p className="mb-6">{post.content}</p>

      {user && user.$id === post.userId && (
        <div>
          <button className="mr-4 px-4 py-2 bg-blue-600 text-white rounded">Edit</button>
          <button className="px-4 py-2 bg-red-600 text-white rounded">Delete</button>
        </div>
      )}
    </div>
  );
}

export default PostDetails;
