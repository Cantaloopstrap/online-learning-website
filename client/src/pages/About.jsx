import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGraduationCap,
  faUsers,
  faBullseye,
  faRocket,
  faHeart,
  faEnvelope,
  faPhone,
  faMapMarkerAlt,
} from "@fortawesome/free-solid-svg-icons";
import {
  faGithub,
  faLinkedin,
  faTwitter,
  faInstagram,
} from "@fortawesome/free-brands-svg-icons";
import { useApi } from "../hooks/useApi";
import { aboutApi, contactApi } from "../services/apiService";
import LoadingSpinner from "../components/common/LoadingSpinner";
import ErrorMessage from "../components/common/ErrorMessage";

const About = () => {
  const {
    data: aboutData,
    loading: aboutLoading,
    error: aboutError,
  } = useApi(aboutApi.get);
  const {
    data: contactData,
    loading: contactLoading,
    error: contactError,
  } = useApi(contactApi.get);

  const mission = {
    title: "Misi Kami",
    description:
      "Membuat pendidikan teknologi berkualitas tinggi dapat diakses oleh semua orang, tanpa memandang latar belakang ekonomi atau geografis. Kami percaya bahwa setiap orang memiliki potensi untuk belajar dan berkembang di bidang teknologi.",
    icon: faBullseye,
  };

  const vision = {
    title: "Visi Kami",
    description:
      "Menjadi platform pembelajaran teknologi terdepan yang membantu jutaan orang di Indonesia dan dunia untuk mengembangkan kemampuan digital dan membangun karir yang sukses di bidang teknologi.",
    icon: faRocket,
  };

  const values = [
    {
      title: "Accessibility",
      description: "Pembelajaran berkualitas harus dapat diakses semua orang",
      icon: faUsers,
    },
    {
      title: "Quality",
      description: "Materi yang selalu up-to-date dan relevan dengan industri",
      icon: faGraduationCap,
    },
    {
      title: "Community",
      description: "Membangun komunitas yang saling mendukung dan berbagi",
      icon: faHeart,
    },
  ];

  const timeline = [
    {
      year: "2024",
      title: "Platform Launch",
      description: "Peluncuran platform pembelajaran online dengan 10+ program",
    },
    {
      year: "2024",
      title: "Community Building",
      description: "Membangun komunitas learner aktif dengan 1000+ anggota",
    },
    {
      year: "2024",
      title: "Partnership",
      description:
        "Kerjasama dengan berbagai institusi dan perusahaan teknologi",
    },
    {
      year: "Future",
      title: "Global Expansion",
      description: "Rencana ekspansi ke berbagai negara di Asia Tenggara",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <FontAwesomeIcon
              icon={faGraduationCap}
              className="text-6xl mb-6 opacity-20"
            />
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Tentang Kami
              <br />
              <span className="text-primary-200">Our Story</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100 max-w-3xl mx-auto">
              Kami adalah platform pembelajaran online yang berdedikasi untuk
              membuat pendidikan teknologi berkualitas tinggi dapat diakses oleh
              semua orang di Indonesia.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="text-center lg:text-left">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto lg:mx-0 mb-6">
                <FontAwesomeIcon
                  icon={mission.icon}
                  className="text-2xl text-primary-600"
                />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {mission.title}
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                {mission.description}
              </p>
            </div>

            <div className="text-center lg:text-left">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto lg:mx-0 mb-6">
                <FontAwesomeIcon
                  icon={vision.icon}
                  className="text-2xl text-green-600"
                />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {vision.title}
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                {vision.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nilai-Nilai Kami
            </h2>
            <p className="text-xl text-gray-600">
              Prinsip yang memandu setiap langkah kami
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 text-center shadow-lg"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FontAwesomeIcon
                    icon={value.icon}
                    className="text-2xl text-primary-600"
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600">
              Tim yang berpengalaman dan berdedikasi
            </p>
          </div>

          {aboutLoading ? (
            <div className="flex justify-center py-12">
              <LoadingSpinner size="xl" />
            </div>
          ) : aboutError ? (
            <ErrorMessage message={aboutError} />
          ) : aboutData ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
              <div className="bg-gray-50 rounded-xl p-6 text-center max-w-sm">
                <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4">
                  <img
                    src={aboutData.photo || "https://via.placeholder.com/200"}
                    alt={aboutData.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {aboutData.name}
                </h3>
                <p className="text-gray-600 mb-4">{aboutData.bio}</p>
                <p className="text-sm text-gray-500 mb-4">
                  {aboutData.history}
                </p>

                {aboutData.social_links && (
                  <div className="flex justify-center space-x-3">
                    {JSON.parse(aboutData.social_links).github && (
                      <a
                        href={JSON.parse(aboutData.social_links).github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 bg-gray-700 hover:bg-gray-800 rounded-full flex items-center justify-center text-white transition-colors"
                        aria-label="GitHub"
                      >
                        <FontAwesomeIcon icon={faGithub} className="text-sm" />
                      </a>
                    )}
                    {JSON.parse(aboutData.social_links).linkedin && (
                      <a
                        href={JSON.parse(aboutData.social_links).linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center text-white transition-colors"
                        aria-label="LinkedIn"
                      >
                        <FontAwesomeIcon
                          icon={faLinkedin}
                          className="text-sm"
                        />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600">
              Perjalanan kami hingga saat ini
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-primary-200 h-full hidden md:block"></div>

            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div
                  key={index}
                  className={`flex items-center ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  } flex-col`}
                >
                  <div className="flex-1 p-6">
                    <div
                      className={`${
                        index % 2 === 0 ? "md:text-right" : "md:text-left"
                      } text-center`}
                    >
                      <div className="inline-block bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-semibold mb-2">
                        {item.year}
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>

                  {/* Timeline dot */}
                  <div className="w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow-lg z-10 hidden md:block"></div>

                  <div className="flex-1"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Get In Touch
            </h2>
            <p className="text-xl text-gray-600">
              Hubungi kami untuk pertanyaan atau kerjasama
            </p>
          </div>

          {contactLoading ? (
            <div className="flex justify-center py-12">
              <LoadingSpinner size="xl" />
            </div>
          ) : contactError ? (
            <ErrorMessage message={contactError} />
          ) : contactData ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon
                    icon={faEnvelope}
                    className="text-2xl text-primary-600"
                  />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Email
                </h3>
                <p className="text-gray-600">{contactData[0]?.email}</p>
              </div>

              <div className="text-center p-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon
                    icon={faPhone}
                    className="text-2xl text-green-600"
                  />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  WhatsApp
                </h3>
                <p className="text-gray-600">{contactData[0]?.whatsapp}</p>
              </div>

              <div className="text-center p-6">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon
                    icon={faMapMarkerAlt}
                    className="text-2xl text-orange-600"
                  />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Location
                </h3>
                <p className="text-gray-600">Indonesia</p>
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            Bergabunglah dengan ribuan pembelajar lainnya dan mulai kembangkan
            skill Anda hari ini!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/programs"
              className="bg-white text-primary-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
            >
              Mulai Belajar
            </a>
            <a
              href="/forum"
              className="border-2 border-white text-white hover:bg-white hover:text-primary-600 px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
            >
              Join Community
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
