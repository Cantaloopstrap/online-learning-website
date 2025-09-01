import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faArrowLeft,
  faPaperPlane,
  faComments
} from '@fortawesome/free-solid-svg-icons';
import { useApi } from '../hooks/useApi';
import { forumsApi, postsApi } from '../services/apiService';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import Button from '../components/common/Button';

const NewPost = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    forum_id: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  
  // Fetch forums for the dropdown
  const { 
    data: forums, 
    loading: forumsLoading, 
    error: forumsError 
  } = useApi(forumsApi.getAll);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.title.trim() || !formData.content.trim() || !formData.forum_id) {
      setError('Please fill in all required fields');
      return;
    }
    
    try {
      setSubmitting(true);
      setError(null);
      
      // Using user_id 1 as a placeholder - in a real app, this would be the logged-in user's ID
      const response = await postsApi.create({
        ...formData,
        forum_id: parseInt(formData.forum_id),
        user_id: 1 // Placeholder user ID
      });
      
      // Redirect to the newly created post
      navigate(`/forum/post/${response.data.id}`);
    } catch (err) {
      console.error('Error creating post:', err);
      setError(err.response?.data?.message || 'Failed to create post. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (forumsLoading) return <LoadingSpinner />;
  if (forumsError) return <ErrorMessage message={forumsError.message} />;

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back button */}
        <Link to="/forum" className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6">
          <FontAwesomeIcon icon={faArrowLeft} className="mr-2" />
          Back to Forum
        </Link>
        
        {/* New Post Form */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              <FontAwesomeIcon icon={faComments} className="mr-2" />
              Create New Discussion
            </h1>
            <p className="text-gray-600">Share your question or start a new topic</p>
          </div>
          
          <form onSubmit={handleSubmit} className="p-6">
            {error && (
              <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700">
                {error}
              </div>
            )}
            
            <div className="mb-6">
              <label htmlFor="forum_id" className="block text-sm font-medium text-gray-700 mb-2">
                Category *
              </label>
              <select
                id="forum_id"
                name="forum_id"
                value={formData.forum_id}
                onChange={handleChange}
                className="w-full px-3 py-2 text-gray-700 border rounded-lg focus:outline-none focus:border-primary-500"
                required
              >
                <option value="">Select a category</option>
                {forums?.map(forum => (
                  <option key={forum.id} value={forum.id}>
                    {forum.title}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="mb-6">
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                Title *
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter a descriptive title"
                className="w-full px-3 py-2 text-gray-700 border rounded-lg focus:outline-none focus:border-primary-500"
                required
              />
            </div>
            
            <div className="mb-6">
              <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
                Content *
              </label>
              <textarea
                id="content"
                name="content"
                value={formData.content}
                onChange={handleChange}
                rows="8"
                placeholder="Describe your question or topic in detail..."
                className="w-full px-3 py-2 text-gray-700 border rounded-lg focus:outline-none focus:border-primary-500"
                required
              ></textarea>
              <p className="mt-2 text-sm text-gray-500">
                Tip: Be specific and provide context to get better responses.
              </p>
            </div>
            
            <div className="flex justify-end">
              <Button 
                type="submit" 
                disabled={submitting}
                className="flex items-center"
              >
                {submitting ? 'Creating...' : (
                  <>
                    <FontAwesomeIcon icon={faPaperPlane} className="mr-2" />
                    Create Discussion
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NewPost;