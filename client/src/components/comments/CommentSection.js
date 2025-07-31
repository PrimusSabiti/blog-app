import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import axios from 'axios';
import { formatDistanceToNow } from 'date-fns';
import toast from 'react-hot-toast';
import CommentForm from './CommentForm';
import CommentItem from './CommentItem';

const CommentSection = ({ postId }) => {
  const { isAuthenticated } = useAuth();
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCommentForm, setShowCommentForm] = useState(false);

  useEffect(() => {
    fetchComments();
  }, [postId]);

  const fetchComments = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/comments/post/${postId}`);
      setComments(response.data.comments);
    } catch (error) {
      console.error('Error fetching comments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddComment = async (content, parentCommentId = null) => {
    try {
      const response = await axios.post('/api/comments', {
        content,
        postId,
        parentCommentId
      });

      const newComment = response.data;
      
      if (parentCommentId) {
        // Add reply to parent comment
        setComments(prevComments => 
          prevComments.map(comment => 
            comment._id === parentCommentId 
              ? { ...comment, replies: [...(comment.replies || []), newComment] }
              : comment
          )
        );
      } else {
        // Add new top-level comment
        setComments(prevComments => [newComment, ...prevComments]);
      }

      toast.success('Comment added successfully!');
      setShowCommentForm(false);
    } catch (error) {
      console.error('Error adding comment:', error);
      toast.error('Failed to add comment');
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await axios.delete(`/api/comments/${commentId}`);
      
      // Remove comment from state
      setComments(prevComments => 
        prevComments.filter(comment => comment._id !== commentId)
      );

      toast.success('Comment deleted successfully!');
    } catch (error) {
      console.error('Error deleting comment:', error);
      toast.error('Failed to delete comment');
    }
  };

  const handleLikeComment = async (commentId) => {
    try {
      const response = await axios.post(`/api/comments/${commentId}/like`);
      
      // Update comment likes in state
      setComments(prevComments => 
        prevComments.map(comment => 
          comment._id === commentId 
            ? { ...comment, likes: response.data.likes }
            : comment
        )
      );
    } catch (error) {
      console.error('Error liking comment:', error);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-gray-800">
          Comments ({comments.length})
        </h3>
        
        {isAuthenticated && (
          <button
            onClick={() => setShowCommentForm(!showCommentForm)}
            className="btn btn-primary btn-sm"
          >
            {showCommentForm ? 'Cancel' : 'Add Comment'}
          </button>
        )}
      </div>

      {!isAuthenticated && (
        <div className="text-center py-6 bg-gray-50 rounded-lg">
          <p className="text-gray-600 mb-2">Please log in to leave a comment</p>
          <button className="btn btn-primary btn-sm">
            Log In
          </button>
        </div>
      )}

      {showCommentForm && (
        <CommentForm
          onSubmit={handleAddComment}
          onCancel={() => setShowCommentForm(false)}
          placeholder="Write your comment..."
        />
      )}

      <div className="space-y-4">
        {comments.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No comments yet. Be the first to comment!
          </div>
        ) : (
          comments.map((comment) => (
            <CommentItem
              key={comment._id}
              comment={comment}
              onDelete={handleDeleteComment}
              onLike={handleLikeComment}
              onReply={handleAddComment}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default CommentSection; 