import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

const CommentForm = ({ onSubmit, onCancel, placeholder = 'Write your comment...', initialValue = '' }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    defaultValues: {
      content: initialValue
    }
  });

  const handleFormSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      await onSubmit(data.content);
      reset();
    } catch (error) {
      console.error('Error submitting comment:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    reset();
    onCancel?.();
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      <div className="form-group">
        <textarea
          {...register('content', {
            required: 'Comment content is required',
            minLength: {
              value: 1,
              message: 'Comment cannot be empty'
            },
            maxLength: {
              value: 1000,
              message: 'Comment cannot exceed 1000 characters'
            }
          })}
          className={`form-input form-textarea ${errors.content ? 'border-red-500' : ''}`}
          placeholder={placeholder}
          rows={4}
        />
        {errors.content && (
          <p className="text-red-500 text-sm mt-1">{errors.content.message}</p>
        )}
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn btn-primary btn-sm"
        >
          {isSubmitting ? 'Posting...' : 'Post Comment'}
        </button>
        
        {onCancel && (
          <button
            type="button"
            onClick={handleCancel}
            className="btn btn-outline btn-sm"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default CommentForm; 