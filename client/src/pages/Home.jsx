import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faRocket, 
  faGraduationCap, 
  faUsers, 
  faCertificate,
  faChevronRight,
  faCode,
  faLaptopCode,
  faDatabase,
  faMobile,
  faStar
} from '@fortawesome/free-solid-svg-icons';
import { useApi } from '../hooks/useApi';
import { programsApi, roadmapsApi } from '../services/apiService';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import Button from '../components/common/Button';

const Home = () => {
  const { data: programs, loading: programsLoading } = useApi(programsApi.getAll);
  const { data: roadmaps, loading: roadmapsLoading } = useApi(roadmapsApi.getAll);

  const stats = [
    { icon: faGraduationCap, number: '10+', label: 'Programs' },
    { icon: faUsers, number: '1000+', label: 'Students' },
    { icon: faCertificate, number: '500+', label: 'Certificates' },
    { icon: faCode, number: '40+', label: 'Modules' }
  ];

  const features = [
    {
      icon: faLaptopCode,
      title: 'Interactive Learning',
      description: 'Belajar dengan praktik langsung melalui coding exercises dan projects'
    },
    {
      icon: faUsers,
      title: 'Community Support',
      description: 'Bergabung dengan komunitas developer untuk diskusi dan networking'
    },
    {
      icon: faCertificate,
      title: 'Free Certificates',
      description: 'Dapatkan sertifikat gratis setelah menyelesaikan program pembelajaran'
    },
    {
      icon: faDatabase,
      title: 'Updated Content',
      description: 'Materi selalu diperbarui mengikuti perkembangan teknologi terkini'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Developer',
      role: 'Frontend Developer',
      content: 'Platform ini sangat membantu saya belajar React dari dasar hingga mahir. Materinya lengkap dan mudah dipahami.',
      rating: 5
    },
    {
      name: 'Ahmad Coder',
      role: 'Fullstack Developer',
      content: 'Roadmap yang disediakan sangat terstruktur. Saya berhasil mendapat pekerjaan sebagai developer berkat platform ini.',
      rating: 5
    },
    {
      name: 'Rina Data Scientist',
      role: 'Data Scientist',
      content: 'Program Python for Data Science sangat comprehensive. Saya sekarang bisa menganalisis data dengan percaya diri.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Belajar Programming
              <br />
              <span className="text-primary-200">Gratis & Mudah</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100 max-w-3xl mx-auto">
              Platform pembelajaran online terlengkap dengan roadmap terstruktur, 
              materi berkualitas, dan komunitas yang mendukung.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/programs">
                <Button size="lg" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold">
                  <FontAwesomeIcon icon={faRocket} className="mr-2" />
                  Mulai Belajar Sekarang
                </Button>
              </Link>
              <Link to="/roadmap">
                <Button 
                  variant="outlineWhite" 
                  size="lg"
                >
                  <FontAwesomeIcon icon={faChevronRight} className="mr-2" />
                  Lihat Roadmap
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon icon={stat.icon} className="text-2xl text-primary-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Programs */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Program Populer
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Pilih program pembelajaran yang sesuai dengan minat dan tujuan karir Anda
            </p>
          </div>

          {programsLoading ? (
            <LoadingSpinner size="xl" className="py-12" />
          ) : programs ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {programs.slice(0, 6).map((program) => (
                <div key={program.id} className="bg-white rounded-xl shadow-lg p-6 card-hover">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                    <FontAwesomeIcon icon={faCode} className="text-primary-600 text-xl" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {program.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {program.description}
                  </p>
                  <Link 
                    to={`/programs/${program.id}`}
                    className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
                  >
                    Pelajari Selengkapnya
                    <FontAwesomeIcon icon={faChevronRight} className="ml-1 text-sm" />
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <ErrorMessage message="Failed to load programs" />
          )}

          <div className="text-center mt-12">
            <Link to="/programs">
              <Button size="lg">
                Lihat Semua Program
                <FontAwesomeIcon icon={faChevronRight} className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Roadmaps */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Roadmap Karir
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Ikuti jalur pembelajaran yang terstruktur sesuai dengan tujuan karir Anda
            </p>
          </div>

          {roadmapsLoading ? (
            <LoadingSpinner size="xl" className="py-12" />
          ) : roadmaps ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {roadmaps.slice(0, 6).map((roadmap) => (
                <div key={roadmap.id} className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl p-6 card-hover">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center mr-3">
                      <FontAwesomeIcon icon={faLaptopCode} className="text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      {roadmap.career_path}
                    </h3>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Jalur pembelajaran terstruktur untuk menjadi {roadmap.career_path.toLowerCase()}
                  </p>
                  <Link 
                    to={`/roadmap/${roadmap.id}`}
                    className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
                  >
                    Mulai Journey
                    <FontAwesomeIcon icon={faChevronRight} className="ml-1 text-sm" />
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <ErrorMessage message="Failed to load roadmaps" />
          )}

          <div className="text-center mt-12">
            <Link to="/roadmap">
              <Button variant="outline" size="lg">
                Lihat Semua Roadmap
                <FontAwesomeIcon icon={faChevronRight} className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Mengapa Memilih Platform Kami?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FontAwesomeIcon icon={feature.icon} className="text-2xl text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Apa Kata Mereka?
            </h2>
            <p className="text-xl text-gray-600">
              Testimoni dari para alumni yang telah berhasil
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FontAwesomeIcon key={i} icon={faStar} className="text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "{testimonial.content}"
                </p>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Siap Memulai Journey Belajar Anda?
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            Bergabunglah dengan ribuan pembelajar lainnya dan mulai kembangkan skill programming Anda hari ini juga!
          </p>
          <Link to="/programs">
            <Button 
              size="xl" 
              className="bg-white text-primary-600 hover:bg-gray-100 font-semibold"
            >
              <FontAwesomeIcon icon={faRocket} className="mr-2" />
              Mulai Belajar Gratis
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
