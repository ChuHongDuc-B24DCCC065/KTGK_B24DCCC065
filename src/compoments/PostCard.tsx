import React from 'react';
import { Link } from 'react-router-dom';
import { Post } from '../types/post';

interface PostCardProps {
  post: Post;
  onDelete: (id: number) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onDelete }) => {
  const handleDelete = () => {
    if (window.confirm('Bạn có chắc muốn xóa bài viết này?')) {
      onDelete(post.id);
    }
  };

  const shortDescription = post.content.length > 100 
    ? post.content.substring(0, 100) + '...' 
    : post.content;

  return (
    <div className="post-card">
      <div className="post-thumbnail">
        <img src={post.thumbnail} alt={post.title} />
      </div>
      <div className="post-content">
        <h3 className="post-title">{post.title}</h3>
        <div className="post-meta">
          <span className="post-author">Tác giả: {post.author}</span>
          <span className="post-date">{post.date}</span>
        </div>
        <p className="post-description">{shortDescription}</p>
        <div className="post-category">
          <span className="category-tag">{post.category}</span>
        </div>
        <div className="post-actions">
          <Link to={`/posts/${post.id}`} className="btn btn-secondary">
            Đọc thêm
          </Link>
          <button 
            onClick={handleDelete} 
            className="btn btn-danger"
          >
            Xóa
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostCard;