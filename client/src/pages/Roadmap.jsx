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
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <SkeletonLoader type="card" count={6} />
            </div>
          ) : filteredRoadmaps.length > 0 ? (
            <>
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                  {selectedCategory === 'all' ? 'Semua Roadmap' : categories.find(cat => cat.id === selectedCategory)?.name}
                </h2>
                <p className="text-2xl text-gray-600">
                  {filteredRoadmaps.length} roadmap karir tersedia
                </p>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
                {filteredRoadmaps.map((roadmap) => {
                  const steps = parseRoadmapSteps(roadmap.steps);
                  const icon = getIconForPath(roadmap.career_path);
                  const color = getColorForPath(roadmap.career_path);

                  return (
                    <div key={roadmap.id} className="bg-white rounded-xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                      {/* Header */}
                      <div className={`bg-gradient-to-r ${color} p-8 text-white`}>
                        <div className="flex items-center mb-4">
                          <div className="w-16 h-16 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-6 shadow-lg">
                            <FontAwesomeIcon icon={icon} className="text-3xl" />
                          </div>
                          <div>
                            <h3 className="text-3xl font-bold">{roadmap.career_path}</h3>
                            <p className="text-lg opacity-90 mt-1">{steps.length} Tahapan Pembelajaran</p>
                          </div>
                        </div>
                      </div>

                      {/* Steps Preview */}
                      <div className="p-8">
                        <h4 className="text-xl font-semibold text-gray-900 mb-6 border-b border-gray-100 pb-2">Learning Path:</h4>
                        <div className="space-y-4">
                          {steps.slice(0, 4).map((step, index) => (
                            <div key={step.id} className="flex items-start space-x-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                              <div className="w-8 h-8 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-base font-bold flex-shrink-0 shadow-sm">
                                {step.id}
                              </div>
                              <div className="flex-1">
                                <p className="text-gray-800 font-medium text-lg">{step.title}</p>
                              </div>
                            </div>
                          ))}
                          {steps.length > 4 && (
                            <div className="text-center mt-4 pt-2 border-t border-gray-100">
                              <span className="text-primary-600 font-medium">
                                +{steps.length - 4} langkah lainnya
                              </span>
                            </div>
                          )}
                        </div>

                        <div className="mt-8 pt-6 border-t border-gray-100">
                          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div className="text-base text-gray-600">
                              <span className="inline-flex items-center bg-gray-50 px-3 py-1 rounded-full">
                                <FontAwesomeIcon icon={faRoute} className="mr-2 text-primary-600" />
                                Roadmap Terstruktur
                              </span>
                            </div>
                            <Link 
                              to={`/roadmap/${roadmap.id}`}
                              className="group w-full sm:w-auto"
                            >
                              <Button size="lg" className="w-full sm:w-auto">
                                Mulai Journey
                                <FontAwesomeIcon 
                                  icon={faChevronRight} 
                                  className="ml-2 transition-transform group-hover:translate-x-2" 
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
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Mengapa Mengikuti Roadmap Kami?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Roadmap kami dirancang untuk membantu Anda mencapai tujuan karir dengan cara yang efektif dan efisien
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-gray-50 rounded-xl p-8 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
                <FontAwesomeIcon icon={faRoute} className="text-3xl text-primary-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Terstruktur & Terarah
              </h3>
              <p className="text-lg text-gray-600">
                Setiap roadmap disusun secara sistematis dengan urutan pembelajaran yang logis dan efektif
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-8 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
                <FontAwesomeIcon icon={faLaptopCode} className="text-3xl text-green-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Praktis & Applicable
              </h3>
              <p className="text-lg text-gray-600">
                Focus pada skill yang benar-benar dibutuhkan di industri dengan project-based learning
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-8 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
                <FontAwesomeIcon icon={faChartBar} className="text-3xl text-orange-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Track Progress
              </h3>
              <p className="text-lg text-gray-600">
                Monitor perkembangan pembelajaran Anda dengan sistem tracking yang komprehensif
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-primary-600 to-primary-800 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full">
            {[...Array(5)].map((_, i) => (
              <div 
                key={i} 
                className="absolute rounded-full bg-white" 
                style={{
                  width: `${Math.random() * 300 + 100}px`,
                  height: `${Math.random() * 300 + 100}px`,
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  opacity: Math.random() * 0.5
                }}
              />
            ))}
          </div>
        </div>
        
        <div className="max-w-5xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Mulai Journey Tech Career Anda Hari Ini
          </h2>
          <p className="text-2xl mb-10 text-primary-100 max-w-3xl mx-auto">
            Bergabunglah dengan ribuan learner lainnya yang telah berhasil mengembangkan karir mereka melalui roadmap terstruktur kami.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/programs" className="w-full sm:w-auto">
              <Button 
                size="xl" 
                className="bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-4 w-full sm:w-auto shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                Lihat Program
              </Button>
            </Link>
            <Link to="/forum" className="w-full sm:w-auto">
              <Button 
                variant="outlineWhite" 
                size="xl"
                className="text-lg px-8 py-4 w-full sm:w-auto hover:bg-white hover:text-primary-600 transition-all duration-300"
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
