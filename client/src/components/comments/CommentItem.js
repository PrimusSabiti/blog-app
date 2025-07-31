import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { formatDistanceToNow } from 'date-fns';
import CommentForm from './CommentForm';

const CommentItem = ({ comment, onDelete, onLike, onReply }) => {
  const { user } = useAuth();
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const canEdit = user?.id === comment.author?._id;
  const canDelete = user?.id === comment.author?._id || user?.isAdmin;
  const isLiked = comment.likes?.includes(user?.id);

  const handleEdit = async (content) => {
    try {
      // Update comment logic would go here
      setShowEditForm(false);
    } catch (error) {
      console.error('Error editing comment:', error);
    }
  };

  const handleReply = async (content) => {
    await onReply(content, comment._id);
    setShowReplyForm(false);
  };

  return (
    <div className="border border-gray-200 rounded-lg p-4">
      <div className="flex items-start gap-3">
        {comment.author?.avatar ? (
          <img
            src={comment.author.avatar}
            alt={comment.author.username}
            className="w-8 h-8 rounded-full"
          />
        ) : (
          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
            <span className="text-gray-600 font-medium text-sm">
              {comment.author?.username?.charAt(0).toUpperCase()}
            </span>
          </div>
        )}

        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="font-medium text-gray-800">
              {comment.author?.username}
            </span>
            <span className="text-sm text-gray-500">
              {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
            </span>
            {comment.isEdited && (
              <span className="text-xs text-gray-400">(edited)</span>
            )}
          </div>

          {showEditForm ? (
            <CommentForm
              onSubmit={handleEdit}
              onCancel={() => setShowEditForm(false)}
              initialValue={comment.content}
              placeholder="Edit your comment..."
            />
          ) : (
            <div className="text-gray-700 mb-3">
              {comment.content}
            </div>
          )}

          <div className="flex items-center gap-4 text-sm">
            <button
              onClick={() => onLike(comment._id)}
              className={`flex items-center gap-1 transition-colors ${
                isLiked ? 'text-red-600' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <svg className="w-4 h-4" fill={isLiked ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              {comment.likes?.length || 0}
            </button>

            <button
              onClick={() => setShowReplyForm(!showReplyForm)}
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              Reply
            </button>

            {canEdit && (
              <button
                onClick={() => setShowEditForm(!showEditForm)}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                Edit
              </button>
            )}

            {canDelete && (
              <button
                onClick={() => onDelete(comment._id)}
                className="text-red-500 hover:text-red-700 transition-colors"
              >
                Delete
              </button>
            )}
          </div>

          {showReplyForm && (
            <div className="mt-4">
              <CommentForm
                onSubmit={handleReply}
                onCancel={() => setShowReplyForm(false)}
                placeholder={`Reply to ${comment.author?.username}...`}
              />
            </div>
          )}

          {/* Replies */}
          {comment.replies && comment.replies.length > 0 && (
            <div className="mt-4 space-y-3">
              {comment.replies.map((reply) => (
                <div key={reply._id} className="ml-6 border-l-2 border-gray-200 pl-4">
                  <div className="flex items-start gap-3">
                    {reply.author?.avatar ? (
                      <img
                        src={reply.author.avatar}
                        alt={reply.author.username}
                        className="w-6 h-6 rounded-full"
                      />
                    ) : (
                      <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
                        <span className="text-gray-600 font-medium text-xs">
                          {reply.author?.username?.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}

                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-gray-800 text-sm">
                          {reply.author?.username}
                        </span>
                        <span className="text-xs text-gray-500">
                          {formatDistanceToNow(new Date(reply.createdAt), { addSuffix: true })}
                        </span>
                      </div>

                      <div className="text-gray-700 text-sm mb-2">
                        {reply.content}
                      </div>

                      <div className="flex items-center gap-3 text-xs">
                        <button
                          onClick={() => onLike(reply._id)}
                          className={`flex items-center gap-1 transition-colors ${
                            reply.likes?.includes(user?.id) ? 'text-red-600' : 'text-gray-500 hover:text-gray-700'
                          }`}
                        >
                          <svg className="w-3 h-3" fill={reply.likes?.includes(user?.id) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                          </svg>
                          {reply.likes?.length || 0}
                        </button>

                        {(user?.id === reply.author?._id || user?.isAdmin) && (
                          <button
                            onClick={() => onDelete(reply._id)}
                            className="text-red-500 hover:text-red-700 transition-colors"
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommentItem; 