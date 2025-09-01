import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faComments, 
  faUsers, 
  faQuestionCircle,
  faRocket,
  faSearch,
  faPlus,
  faChevronRight,
  faThumbsUp,
  faReply,
  faClock,
  faFire
} from '@fortawesome/free-solid-svg-icons';
import {
  faTelegram,
  faDiscord,
  faWhatsapp
} from '@fortawesome/free-brands-svg-icons';
import { useApi } from '../hooks/useApi';
import { forumsApi, postsApi } from '../services/apiService';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import SkeletonLoader from '../components/common/SkeletonLoader';
import Button from '../components/common/Button';
import { formatDate, truncateText } from '../utils/helpers';

const Forum = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const { data: forums, loading: forumsLoading, error: forumsError } = useApi(forumsApi.getAll);
  const { data: posts, loading: postsLoading, error: postsError } = useApi(postsApi.getAll);

  const communityLinks = [
    {
      name: 'Telegram Group',
      icon: faTelegram,
      url: 'https://t.me/example',
      members: '2.5K+',
      description: 'Chat real-time dengan developer lainnya',
      color: 'bg-blue-500'
    },
    {
      name: 'Discord Server',
      icon: faDiscord,
      url: 'https://discord.gg/example', 
      members: '1.8K+',
      description: 'Voice chat dan screen sharing untuk coding session',
      color: 'bg-indigo-500'
    },
    {
      name: 'WhatsApp Group',
      icon: faWhatsapp,
      url: 'https://chat.whatsapp.com/example',
      members: '500+',
      description: 'Diskusi ringan dan sharing tips programming',
      color: 'bg-green-500'
    }
  ];

  const recentTopics = [
    {
      id: 1,
      title: 'Cara deploy aplikasi React ke Vercel?',
      author: 'Andi Developer',
      replies: 12,
      views: 156,
      lastActivity: '2 jam lalu',
      category: 'React'
    },
    {
      id: 2,
      title: 'Best practice untuk REST API dengan Node.js',
      author: 'Sari Backend',
      replies: 8,
      views: 89,
      lastActivity: '4 jam lalu', 
      category: 'Backend'
    },
    {
      id: 3,
      title: 'Tutorial CSS Grid vs Flexbox',
      author: 'Budi Frontend',
      replies: 15,
      views: 234,
      lastActivity: '1 hari lalu',
      category: 'CSS'
    }
  ];

  const filteredPosts = posts?.filter(post => {
    const matchesSearch = !searchTerm || 
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.content.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || 
      (forums && forums.some(forum => forum.id === post.forum_id && forum.title.toLowerCase().includes(selectedCategory)));
    
    return matchesSearch && matchesCategory;
  }) || [];

  const categories = [
    { id: 'all', name: 'Semua Diskusi', icon: faComments },
    { id: 'web', name: 'Web Development', icon: faRocket },
    { id: 'data', name: 'Data Science', icon: faQuestionCircle },
    { id: 'frontend', name: 'Frontend', icon: faUsers },
    { id: 'backend', name: 'Backend', icon: faUsers }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <FontAwesomeIcon icon={faComments} className="text-6xl mb-6 opacity-20" />
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Community Forum
              <br />
              <span className="text-primary-200">Diskusi & Berbagi</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100 max-w-3xl mx-auto">
              Tempat berkumpul para developer dan learner untuk berdiskusi, bertanya, 
              dan saling membantu dalam journey pembelajaran programming.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/forum/post/new">
                <Button size="lg" className="bg-white text-primary-600 hover:bg-gray-100">
                  <FontAwesomeIcon icon={faPlus} className="mr-2" />
                  Buat Diskusi Baru
                </Button>
              </Link>
              <Button variant="outlineWhite" size="lg">
                <FontAwesomeIcon icon={faSearch} className="mr-2" />
                Cari Topik
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Community Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faUsers} className="text-2xl text-primary-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">5,000+</div>
              <div className="text-gray-600">Active Members</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faComments} className="text-2xl text-green-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">1,200+</div>
              <div className="text-gray-600">Discussions</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faQuestionCircle} className="text-2xl text-orange-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">800+</div>
              <div className="text-gray-600">Questions Solved</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faRocket} className="text-2xl text-purple-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">200+</div>
              <div className="text-gray-600">Projects Shared</div>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Categories */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 mb-8">
            <div className="flex-1 relative">
              <FontAwesomeIcon 
                icon={faSearch} 
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" 
              />
              <input
                type="text"
                placeholder="Cari diskusi, topik, atau pertanyaan..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                <FontAwesomeIcon icon={category.icon} className="mr-2" />
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Forum Categories */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Forum Categories</h2>
                  <p className="text-gray-600">Pilih kategori untuk mulai berdiskusi</p>
                </div>

                {forumsLoading ? (
                  <div className="p-6">
                    <SkeletonLoader type="list" count={1} />
                  </div>
                ) : forumsError ? (
                  <div className="p-6">
                    <ErrorMessage message={forumsError} />
                  </div>
                ) : forums ? (
                  <div className="divide-y divide-gray-100">
                    {forums.map((forum) => (
                      <div key={forum.id} className="p-6 hover:bg-gray-50 transition-colors">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">
                              {forum.title}
                            </h3>
                            <p className="text-gray-600 mb-3">
                              {truncateText(forum.description, 120)}
                            </p>
                            <div className="flex items-center text-sm text-gray-500">
                              <FontAwesomeIcon icon={faComments} className="mr-1" />
                              <span className="mr-4">12 discussions</span>
                              <FontAwesomeIcon icon={faClock} className="mr-1" />
                              <span>Last post 2 hours ago</span>
                            </div>
                          </div>
                          <Link to={`/forum/${forum.id}`}>
                            <Button size="sm" variant="outline">
                              <FontAwesomeIcon icon={faChevronRight} />
                            </Button>
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>

              {/* Recent Discussions */}
              <div className="bg-white rounded-xl shadow-lg overflow-hidden mt-8">
                <div className="p-6 border-b border-gray-100">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Recent Discussions</h2>
                  <p className="text-gray-600">Diskusi terbaru dari komunitas</p>
                </div>

                <div className="divide-y divide-gray-100">
                  {filteredPosts?.map((post) => (
                    <div key={post.id} className="p-6 hover:bg-gray-50 transition-colors">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center mb-2">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800 mr-2">
                              {post.forum_title}
                            </span>
                            {post.is_pinned && <FontAwesomeIcon icon={faFire} className="text-orange-500 text-sm" />}
                          </div>
                          <Link to={`/forum/post/${post.id}`}>
                            <h4 className="text-lg font-semibold text-gray-900 mb-2 hover:text-primary-600 cursor-pointer">
                              {post.title}
                            </h4>
                          </Link>
                          <div className="flex items-center text-sm text-gray-500 space-x-4">
                            <span>by {post.user_name || 'Anonymous'}</span>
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
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Community Links */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Join Our Community</h3>
                <div className="space-y-4">
                  {communityLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center p-4 rounded-lg border border-gray-200 hover:border-primary-300 hover:shadow-md transition-all duration-200"
                    >
                      <div className={`w-12 h-12 ${link.color} rounded-full flex items-center justify-center mr-4`}>
                        <FontAwesomeIcon icon={link.icon} className="text-white text-xl" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900">{link.name}</h4>
                        <p className="text-sm text-gray-500">{link.members} members</p>
                      </div>
                      <FontAwesomeIcon icon={faChevronRight} className="text-gray-400" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Forum Rules */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Community Guidelines</h3>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2">•</span>
                    Gunakan bahasa yang sopan dan professional
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2">•</span>
                    Berikan konteks yang jelas saat bertanya
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2">•</span>
                    Jangan spam atau posting konten yang tidak relevan
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2">•</span>
                    Bantu sesama member dengan jawaban yang konstruktif
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2">•</span>
                    Gunakan search sebelum membuat topik baru
                  </li>
                </ul>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Link to="/forum/post/new">
                    <Button fullWidth variant="outline">
                      <FontAwesomeIcon icon={faPlus} className="mr-2" />
                      New Discussion
                    </Button>
                  </Link>
                  <Button fullWidth variant="ghost">
                    <FontAwesomeIcon icon={faSearch} className="mr-2" />
                    Search Topics
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Punya Pertanyaan Programming?
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            Jangan ragu untuk bertanya! Komunitas kami siap membantu Anda mengatasi tantangan programming.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary-600 hover:bg-gray-100">
              Mulai Diskusi
            </Button>
            <Button variant="outlineWhite" size="lg">
              Lihat Program
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Forum;
