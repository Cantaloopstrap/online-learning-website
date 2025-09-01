import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faComments, 
  faArrowLeft,
  faSearch,
  faPlus,
  faThumbsUp,
  faReply,
  faClock,
  faFire,
  faUser
} from '@fortawesome/free-solid-svg-icons';
import { useApi } from '../hooks/useApi';
import { forumsApi } from '../services/apiService';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import Button from '../components/common/Button';
import { formatDate, truncateText } from '../utils/helpers';

// Forum detail page for /forum/:id
const ForumDetail = () => {
  const { id } = useParams();
  const [searchTerm, setSearchTerm] = useState('');
  
  const { 
    data: forumData, 
    loading, 
    error, 
    refetch 
  } = useApi(() => forumsApi.getById(id), [id]);

  if (loading) return <LoadingSpinner size="xl" className="py-12" />;
  if (error) return (
    <ErrorMessage 
      message="Failed to load forum details" 
      onRetry={refetch} 
    />
  );
  if (!forumData) return <ErrorMessage message="Forum not found" />;

  const { forum, posts } = forumData;

  // Filter posts based on search term
  const filteredPosts = posts?.filter(post => {
    return !searchTerm || 
      post.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.content?.toLowerCase().includes(searchTerm.toLowerCase());
  }) || [];

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back button */}
        <Link
          to="/forum"
          className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6"
        >
          <FontAwesomeIcon icon={faArrowLeft} className="mr-2" />
          Back to Forum
        </Link>

        {/* Forum Header */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
          <div className="p-6 border-b border-gray-100">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              {forum.title}
            </h1>
            <p className="text-gray-600">
              {forum.description}
            </p>
          </div>
        </div>

        {/* Search & Actions */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <FontAwesomeIcon 
              icon={faSearch} 
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" 
            />
            <input
              type="text"
              placeholder="Search in this forum..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <Link to="/forum/post/new">
            <Button className="whitespace-nowrap">
              <FontAwesomeIcon icon={faPlus} className="mr-2" />
              New Discussion
            </Button>
          </Link>
        </div>

        {/* Posts List */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              <FontAwesomeIcon icon={faComments} className="mr-2" />
              Discussions
            </h2>
            <p className="text-gray-600">
              {filteredPosts.length} discussions in this forum
            </p>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              {searchTerm ? 'No discussions match your search' : 'No discussions in this forum yet'}
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {filteredPosts.map((post) => (
                <div key={post.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        {post.is_pinned && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800 mr-2">
                            Pinned
                          </span>
                        )}
                      </div>
                      <Link to={`/forum/post/${post.id}`}>
                        <h4 className="text-lg font-semibold text-gray-900 mb-2 hover:text-primary-600 cursor-pointer">
                          {post.title}
                        </h4>
                      </Link>
                      <p className="text-gray-600 mb-3">
                        {truncateText(post.content, 150)}
                      </p>
                      <div className="flex items-center text-sm text-gray-500 space-x-4">
                        <span className="flex items-center">
                          <FontAwesomeIcon icon={faUser} className="mr-1" />
                          {post.user_name || 'Anonymous'}
                        </span>
                        <span className="flex items-center">
                          <FontAwesomeIcon icon={faReply} className="mr-1" />
                          {post.reply_count || 0} replies
                        </span>
                        <span>{post.view_count || 0} views</span>
                        <span>{formatDate(post.created_at)}</span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button className="text-gray-400 hover:text-primary-600">
                        <FontAwesomeIcon icon={faThumbsUp} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* CTA Section */}
        <div className="bg-primary-50 rounded-xl p-8 mt-8 text-center">
          <h3 className="text-xl font-bold text-primary-800 mb-4">
            Don't see what you're looking for?
          </h3>
          <p className="text-primary-600 mb-6">
            Start a new discussion and get answers from the community
          </p>
          <Link to="/forum/post/new">
            <Button size="lg">
              <FontAwesomeIcon icon={faPlus} className="mr-2" />
              Create New Discussion
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForumDetail;