import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faRoute, 
  faChevronRight, 
  faCode, 
  faLaptopCode,
  faDatabase,
  faMobile,
  faServer,
  faShieldAlt,
  faPalette,
  faRobot,
  faChartBar
} from '@fortawesome/free-solid-svg-icons';
import { useApi } from '../hooks/useApi';
import { roadmapsApi } from '../services/apiService';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import SkeletonLoader from '../components/common/SkeletonLoader';
import Button from '../components/common/Button';
import { parseRoadmapSteps } from '../utils/helpers';

const Roadmap = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const { data: roadmaps, loading, error, refetch } = useApi(roadmapsApi.getAll);

  const categories = [
    { id: 'all', name: 'Semua', icon: faRoute },
    { id: 'web', name: 'Web Development', icon: faCode },
    { id: 'mobile', name: 'Mobile Development', icon: faMobile },
    { id: 'data', name: 'Data Science', icon: faChartBar },
    { id: 'devops', name: 'DevOps', icon: faServer },
    { id: 'security', name: 'Security', icon: faShieldAlt },
    { id: 'design', name: 'UI/UX Design', icon: faPalette },
    { id: 'ai', name: 'AI/ML', icon: faRobot }
  ];

  const getIconForPath = (pathName) => {
    const name = pathName.toLowerCase();
    if (name.includes('web') || name.includes('frontend') || name.includes('fullstack')) return faCode;
    if (name.includes('mobile')) return faMobile;
    if (name.includes('data') || name.includes('scientist')) return faChartBar;
    if (name.includes('devops')) return faServer;
    if (name.includes('security')) return faShieldAlt;
    if (name.includes('design') || name.includes('ui')) return faPalette;
    if (name.includes('machine') || name.includes('ai')) return faRobot;
    return faLaptopCode;
  };

  const getColorForPath = (pathName) => {
    const name = pathName.toLowerCase();
    if (name.includes('web') || name.includes('frontend') || name.includes('fullstack')) return 'from-blue-500 to-blue-600';
    if (name.includes('mobile')) return 'from-purple-500 to-purple-600';
    if (name.includes('data') || name.includes('scientist')) return 'from-green-500 to-green-600';
    if (name.includes('devops')) return 'from-orange-500 to-orange-600';
    if (name.includes('security')) return 'from-red-500 to-red-600';
    if (name.includes('design') || name.includes('ui')) return 'from-pink-500 to-pink-600';
    if (name.includes('machine') || name.includes('ai')) return 'from-indigo-500 to-indigo-600';
    return 'from-gray-500 to-gray-600';
  };

  const filteredRoadmaps = roadmaps?.filter(roadmap => {
    if (selectedCategory === 'all') return true;
    const pathName = roadmap.career_path.toLowerCase();
    
    switch (selectedCategory) {
      case 'web':
        return pathName.includes('web') || pathName.includes('frontend') || pathName.includes('fullstack');
      case 'mobile':
        return pathName.includes('mobile');
      case 'data':
        return pathName.includes('data') || pathName.includes('scientist');
      case 'devops':
        return pathName.includes('devops');
      case 'security':
        return pathName.includes('security');
      case 'design':
        return pathName.includes('design') || pathName.includes('ui');
      case 'ai':
        return pathName.includes('machine') || pathName.includes('ai');
      default:
        return true;
    }
  }) || [];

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
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <FontAwesomeIcon icon={faRoute} className="text-6xl mb-6 opacity-20" />
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Roadmap Karir
              <br />
              <span className="text-primary-200">Tech Career Path</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100 max-w-3xl mx-auto">
              Ikuti jalur pembelajaran yang terstruktur dan terarah untuk mencapai tujuan karir Anda di bidang teknologi. 
              Setiap roadmap dirancang khusus oleh para ahli industri.
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <FontAwesomeIcon icon={category.icon} className="mr-2" />
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmaps Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <SkeletonLoader type="card" count={6} />
            </div>
          ) : filteredRoadmaps.length > 0 ? (
            <>
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  {selectedCategory === 'all' ? 'Semua Roadmap' : categories.find(cat => cat.id === selectedCategory)?.name}
                </h2>
                <p className="text-xl text-gray-600">
                  {filteredRoadmaps.length} roadmap karir tersedia
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {filteredRoadmaps.map((roadmap) => {
                  const steps = parseRoadmapSteps(roadmap.steps);
                  const icon = getIconForPath(roadmap.career_path);
                  const color = getColorForPath(roadmap.career_path);

                  return (
                    <div key={roadmap.id} className="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
                      {/* Header */}
                      <div className={`bg-gradient-to-r ${color} p-6 text-white`}>
                        <div className="flex items-center mb-4">
                          <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-4">
                            <FontAwesomeIcon icon={icon} className="text-2xl" />
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold">{roadmap.career_path}</h3>
                            <p className="text-sm opacity-90">{steps.length} Tahapan Pembelajaran</p>
                          </div>
                        </div>
                      </div>

                      {/* Steps Preview */}
                      <div className="p-6">
                        <h4 className="text-lg font-semibold text-gray-900 mb-4">Learning Path:</h4>
                        <div className="space-y-3">
                          {steps.slice(0, 4).map((step, index) => (
                            <div key={step.id} className="flex items-start space-x-3">
                              <div className="w-6 h-6 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0">
                                {step.id}
                              </div>
                              <div className="flex-1">
                                <p className="text-gray-700 font-medium">{step.title}</p>
                              </div>
                            </div>
                          ))}
                          {steps.length > 4 && (
                            <div className="text-center">
                              <span className="text-gray-500 text-sm">
                                +{steps.length - 4} langkah lainnya
                              </span>
                            </div>
                          )}
                        </div>

                        <div className="mt-6 pt-6 border-t border-gray-100">
                          <div className="flex items-center justify-between">
                            <div className="text-sm text-gray-500">
                              <span className="inline-flex items-center">
                                <FontAwesomeIcon icon={faRoute} className="mr-1" />
                                Roadmap Terstruktur
                              </span>
                            </div>
                            <Link 
                              to={`/roadmap/${roadmap.id}`}
                              className="group"
                            >
                              <Button>
                                Mulai Journey
                                <FontAwesomeIcon 
                                  icon={faChevronRight} 
                                  className="ml-2 transition-transform group-hover:translate-x-1" 
                                />
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="text-center py-16">
              <FontAwesomeIcon icon={faRoute} className="text-6xl text-gray-300 mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                Belum ada roadmap untuk kategori ini
              </h3>
              <p className="text-gray-500 mb-6">
                Roadmap untuk kategori ini sedang dalam pengembangan
              </p>
              <Button onClick={() => setSelectedCategory('all')} variant="outline">
                Lihat Semua Roadmap
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Mengapa Mengikuti Roadmap Kami?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faRoute} className="text-2xl text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Terstruktur & Terarah
              </h3>
              <p className="text-gray-600">
                Setiap roadmap disusun secara sistematis dengan urutan pembelajaran yang logis dan efektif
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faLaptopCode} className="text-2xl text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Praktis & Applicable
              </h3>
              <p className="text-gray-600">
                Focus pada skill yang benar-benar dibutuhkan di industri dengan project-based learning
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faChartBar} className="text-2xl text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Track Progress
              </h3>
              <p className="text-gray-600">
                Monitor perkembangan pembelajaran Anda dengan sistem tracking yang komprehensif
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Mulai Journey Tech Career Anda Hari Ini
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            Bergabunglah dengan ribuan learner lainnya yang telah berhasil mengembangkan karir mereka melalui roadmap terstruktur kami.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/programs">
              <Button 
                size="lg" 
                className="bg-white text-primary-600 hover:bg-gray-100"
              >
                Lihat Program
              </Button>
            </Link>
            <Link to="/forum">
              <Button 
                variant="outlineWhite" 
                size="lg"
              >
                Join Community
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Roadmap;
