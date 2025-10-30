import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Post } from '../types/post';

interface PostDetailProps {
  posts: Post[];
  onDeletePost: (id: number) => void;
}

const PostDetail: React.FC<PostDetailProps> = ({ posts, onDeletePost }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const post = posts.find(p => p.id === parseInt(id!));

  if (!post) {
    return (
      <div className="post-detail">
        <div className="not-found">
          <h2>Bài viết không tồn tại</h2>
          <Link to="/" className="btn btn-primary">Quay lại trang chủ</Link>
        </div>
      </div>
    );
  }

  const handleDelete = () => {
    if (window.confirm('Bạn có chắc muốn xóa bài viết này?')) {
      onDeletePost(post.id);
      navigate('/');
    }
  };

  return (
    <div className="post-detail">
      <div className="post-detail-header">
        <h1>{post.title}</h1>
        <div className="post-meta">
          <span className="post-author">Tác giả: {post.author}</span>
          <span className="post-date">Ngày đăng: {post.date}</span>
          <span className="post-category">Thể loại: {post.category}</span>
        </div>
      </div>

      <div className="post-thumbnail">
        <img src={post.thumbnail} alt={post.title} />
      </div>

      <div className="post-content">
        <p>{post.content}</p>
      </div>

      <div className="post-actions">
        <button onClick={() => navigate('/')} className="btn btn-secondary">
          Quay lại
        </button>
        <Link to={`/posts/edit/${post.id}`} className="btn btn-primary">
          Chỉnh sửa
        </Link>
        <button onClick={handleDelete} className="btn btn-danger">
          Xóa bài viết
        </button>
      </div>
    </div>
  );
};

export default PostDetail;