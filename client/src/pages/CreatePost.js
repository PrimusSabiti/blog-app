import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import toast from 'react-hot-toast';

const CreatePost = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState('draft');

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch
  } = useForm();

  const content = watch('content', '');

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const response = await axios.post('/api/posts', {
        ...data,
        status,
        tags: data.tags ? data.tags.split(',').map(tag => tag.trim()) : []
      });

      toast.success('Post created successfully!');
      navigate(`/post/${response.data._id}`);
    } catch (error) {
      console.error('Error creating post:', error);
      toast.error('Failed to create post');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Create New Post</h1>
        <p className="text-gray-600">Share your thoughts with the world</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="form-group">
          <label htmlFor="title" className="form-label">
            Title *
          </label>
          <input
            type="text"
            id="title"
            className={`form-input ${errors.title ? 'border-red-500' : ''}`}
            placeholder="Enter your post title"
            {...register('title', {
              required: 'Title is required',
              minLength: {
                value: 1,
                message: 'Title cannot be empty'
              },
              maxLength: {
                value: 200,
                message: 'Title cannot exceed 200 characters'
              }
            })}
          />
          {errors.title && (
            <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="content" className="form-label">
            Content *
          </label>
          <textarea
            id="content"
            className={`form-input form-textarea ${errors.content ? 'border-red-500' : ''}`}
            placeholder="Write your post content here... (Markdown supported)"
            rows={15}
            {...register('content', {
              required: 'Content is required',
              minLength: {
                value: 1,
                message: 'Content cannot be empty'
              }
            })}
          />
          {errors.content && (
            <p className="text-red-500 text-sm mt-1">{errors.content.message}</p>
          )}
          <div className="text-sm text-gray-500 mt-2">
            {content.length} characters
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="excerpt" className="form-label">
            Excerpt (Optional)
          </label>
          <textarea
            id="excerpt"
            className="form-input form-textarea"
            placeholder="A brief summary of your post..."
            rows={3}
            {...register('excerpt', {
              maxLength: {
                value: 300,
                message: 'Excerpt cannot exceed 300 characters'
              }
            })}
          />
          {errors.excerpt && (
            <p className="text-red-500 text-sm mt-1">{errors.excerpt.message}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="tags" className="form-label">
            Tags (Optional)
          </label>
          <input
            type="text"
            id="tags"
            className="form-input"
            placeholder="Enter tags separated by commas (e.g., technology, programming, web)"
            {...register('tags')}
          />
          <p className="text-sm text-gray-500 mt-1">
            Separate tags with commas
          </p>
        </div>

        <div className="form-group">
          <label htmlFor="featuredImage" className="form-label">
            Featured Image URL (Optional)
          </label>
          <input
            type="url"
            id="featuredImage"
            className="form-input"
            placeholder="https://example.com/image.jpg"
            {...register('featuredImage')}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Status</label>
          <div className="flex gap-4">
            <label className="flex items-center">
              <input
                type="radio"
                value="draft"
                checked={status === 'draft'}
                onChange={(e) => setStatus(e.target.value)}
                className="mr-2"
              />
              Draft
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                value="published"
                checked={status === 'published'}
                onChange={(e) => setStatus(e.target.value)}
                className="mr-2"
              />
              Published
            </label>
          </div>
        </div>

        <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-primary btn-lg"
          >
            {isSubmitting ? 'Creating...' : 'Create Post'}
          </button>
          
          <button
            type="button"
            onClick={() => navigate('/')}
            className="btn btn-outline btn-lg"
          >
            Cancel
          </button>
        </div>
      </form>

      {/* Markdown Preview */}
      {content && (
        <div className="mt-8 p-6 bg-gray-50 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Preview</h3>
          <div className="prose max-w-none">
            <div className="bg-white p-4 rounded border">
              <h1 className="text-2xl font-bold mb-4">{watch('title')}</h1>
              <div className="whitespace-pre-wrap">{content}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreatePost; 