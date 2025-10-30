import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Post } from '../types/post';
import PostCard from './PostCard';

interface PostListProps {
  posts: Post[];
  onDeletePost: (id: number) => void;
}

const PostList: React.FC<PostListProps> = ({ posts, onDeletePost }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="post-list">
      <div className="post-list-header">
        <h1>Danh sách bài viết</h1>
        <Link to="/create" className="btn btn-primary">
          Viết bài mới
        </Link>
      </div>

      <div className="post-list-info">
        <div className="search-box">
          <input
            type="text"
            placeholder="Tìm kiếm theo tiêu đề..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="total-posts">
          Tổng số bài viết: {filteredPosts.length}
        </div>
      </div>

      <div className="posts-grid">
        {filteredPosts.map(post => (
          <PostCard 
            key={post.id} 
            post={post} 
            onDelete={onDeletePost}
          />
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <div className="no-posts">
          <p>Không có bài viết nào được tìm thấy.</p>
        </div>
      )}
    </div>
  );
};

export default PostList;