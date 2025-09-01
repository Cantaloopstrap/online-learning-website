import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faCode, 
  faChevronRight, 
  faSearch, 
  faFilter,
  faGraduationCap,
  faBookOpen,
  faPlay
} from '@fortawesome/free-solid-svg-icons';
import { useApi } from '../hooks/useApi';
import { programsApi } from '../services/apiService';
import { onlineCoursesApi } from '../services/apiService';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import SkeletonLoader from '../components/common/SkeletonLoader';
import Button from '../components/common/Button';
import { truncateText } from '../utils/helpers';

const Programs = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('title');
  
  const { data: programs, loading, error, refetch } = useApi(programsApi.getAll);
  const { data: onlineCourses, loading: onlineCoursesLoading, error: onlineCoursesError } = useApi(onlineCoursesApi.getAll);

  // Filter and sort programs
  const filteredAndSortedPrograms = programs
    ?.filter(program => 
      program.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      program.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
    ?.sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'newest':
          return b.id - a.id; // Assuming higher ID means newer
        case 'popular':
          return Math.random() - 0.5; // Random for demo purposes
        default:
          return 0;
      }
    }) || [];

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };

  const programCategories = [
    { name: 'Web Development', count: 3, color: 'bg-blue-100 text-blue-800' },
    { name: 'Data Science', count: 2, color: 'bg-green-100 text-green-800' },
    { name: 'Mobile Development', count: 1, color: 'bg-purple-100 text-purple-800' },
    { name: 'DevOps', count: 1, color: 'bg-orange-100 text-orange-800' },
    { name: 'Security', count: 1, color: 'bg-red-100 text-red-800' },
    { name: 'Design', count: 1, color: 'bg-pink-100 text-pink-800' },
    { name: 'Machine Learning', count: 1, color: 'bg-indigo-100 text-indigo-800' }
  ];

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ErrorMessage message={error} onRetry={refetch} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Program Pembelajaran
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Jelajahi berbagai program pembelajaran yang dirancang untuk membantu Anda 
              menguasai teknologi terbaru dan mengembangkan karir di bidang teknologi.
            </p>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
            <div className="flex-1 relative">
              <FontAwesomeIcon 
                icon={faSearch} 
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" 
              />
              <input
                type="text"
                placeholder="Cari program pembelajaran..."
                value={searchTerm}
                onChange={handleSearch}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div className="relative">
              <FontAwesomeIcon 
                icon={faFilter} 
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" 
              />
              <select
                value={sortBy}
                onChange={handleSortChange}
                className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
              >
                <option value="title">Urutkan A-Z</option>
                <option value="newest">Terbaru</option>
                <option value="popular">Populer</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Kategori Program</h2>
          <div className="flex flex-wrap gap-3">
            {programCategories.map((category) => (
              <span
                key={category.name}
                className={`inline-flex items-center px-3 py-2 rounded-full text-sm font-medium cursor-pointer hover:opacity-80 transition-opacity ${category.color}`}
              >
                {category.name}
                <span className="ml-2 bg-white bg-opacity-50 rounded-full px-2 py-1 text-xs">
                  {category.count}
                </span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <SkeletonLoader type="card" count={6} />
            </div>
          ) : filteredAndSortedPrograms.length > 0 ? (
            <>
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900">
                  {filteredAndSortedPrograms.length} Program Ditemukan
                </h2>
                <div className="text-sm text-gray-500">
                  {searchTerm && `Hasil pencarian untuk "${searchTerm}"`}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredAndSortedPrograms.map((program) => (
                  <div key={program.id} className="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
                    {/* Program Header */}
                    <div className="p-6 border-b border-gray-100">
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-3">
                          <FontAwesomeIcon icon={faCode} className="text-primary-600 text-xl" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold text-gray-900 line-clamp-1">
                            {program.title}
                          </h3>
                          <div className="flex items-center mt-1 space-x-4 text-sm text-gray-500">
                            <span className="inline-flex items-center">
                              <FontAwesomeIcon icon={faBookOpen} className="mr-1" />
                              4 Modul
                            </span>
                            <span className="inline-flex items-center">
                              <FontAwesomeIcon icon={faPlay} className="mr-1" />
                              2-3 Video
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Program Content */}
                    <div className="p-6">
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {truncateText(program.description, 120)}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                            <FontAwesomeIcon icon={faGraduationCap} className="text-green-600 text-sm" />
                          </div>
                          <span className="text-sm text-gray-600">Gratis</span>
                        </div>

                        <Link 
                          to={`/programs/${program.id}`}
                          className="group"
                        >
                          <Button size="sm">
                            Mulai Belajar
                            <FontAwesomeIcon 
                              icon={faChevronRight} 
                              className="ml-1 text-sm transition-transform group-hover:translate-x-1" 
                            />
                          </Button>
                        </Link>
                      </div>
                    </div>

                    {/* Program Footer */}
                    <div className="px-6 py-3 bg-gray-50 border-t border-gray-100">
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>Level: Pemula</span>
                        <span className="text-green-600 font-medium">
                          ✓ Sertifikat Gratis
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-16">
              <FontAwesomeIcon icon={faSearch} className="text-6xl text-gray-300 mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                Tidak ada program ditemukan
              </h3>
              <p className="text-gray-500 mb-6">
                {searchTerm 
                  ? `Tidak ada program yang cocok dengan pencarian "${searchTerm}"` 
                  : 'Belum ada program yang tersedia saat ini'
                }
              </p>
              {searchTerm && (
                <Button onClick={() => setSearchTerm('')} variant="outline">
                  Hapus Filter
                </Button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Belum Menemukan Program yang Tepat?
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            Bergabunglah dengan komunitas kami dan dapatkan rekomendasi program yang sesuai dengan tujuan karir Anda.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/forum">
              <Button 
                size="lg" 
                className="bg-white text-primary-600 hover:bg-gray-100"
              >
                Bergabung Forum
              </Button>
            </Link>
            <Link to="/roadmap">
              <Button 
                variant="outlineWhite" 
                size="lg"
              >
                Lihat Roadmap
              </Button>
            </Link>
          </div>
        </div>
      </section>
      {/* Online Courses Section */}
      <section className="mt-12">
        <h2 className="text-xl font-bold mb-4">Online Courses</h2>
        {onlineCoursesLoading ? (
          <SkeletonLoader count={3} />
        ) : onlineCoursesError ? (
          <ErrorMessage message="Failed to load online courses." />
        ) : onlineCourses && onlineCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {onlineCourses.map(course => (
              <div key={course.id} className="bg-white rounded-lg shadow p-4 flex flex-col">
                <h3 className="text-lg font-semibold mb-2">{course.title}</h3>
                {course.youtube_link && (
                  <a href={course.youtube_link} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center">
                    <FontAwesomeIcon icon={faPlay} className="mr-2" />Watch on YouTube
                  </a>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No online courses available.</p>
        )}
      </section>
    </div>
  );
};

export default Programs;
