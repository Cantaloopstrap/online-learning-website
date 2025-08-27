import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBook,
  faExternalLinkAlt,
  faSearch,
  faFilter,
  faCode,
  faDatabase,
} from "@fortawesome/free-solid-svg-icons";
import {
  faReact,
  faNodeJs,
  faVuejs,
  faAngular,
  faHtml5,
  faCss3Alt,
  faJsSquare,
  faPython,
  faDocker,
} from "@fortawesome/free-brands-svg-icons";
import { useApi } from "../hooks/useApi";
import { documentariesApi } from "../services/apiService";
import LoadingSpinner from "../components/common/LoadingSpinner";
import ErrorMessage from "../components/common/ErrorMessage";
import SkeletonLoader from "../components/common/SkeletonLoader";
import Button from "../components/common/Button";

const Documentaries = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const {
    data: documentaries,
    loading,
    error,
    refetch,
  } = useApi(documentariesApi.getAll);

  const categories = [
    { id: "all", name: "All Resources", icon: faBook },
    { id: "html", name: "HTML", icon: faHtml5, color: "text-orange-600" },
    { id: "css", name: "CSS", icon: faCss3Alt, color: "text-blue-600" },
    {
      id: "javascript",
      name: "JavaScript",
      icon: faJsSquare,
      color: "text-yellow-600",
    },
    { id: "python", name: "Python", icon: faPython, color: "text-green-600" },
    { id: "react", name: "React", icon: faReact, color: "text-cyan-600" },
    { id: "node", name: "Node.js", icon: faNodeJs, color: "text-green-500" },
    {
      id: "database",
      name: "Database",
      icon: faDatabase,
      color: "text-purple-600",
    },
  ];

  const externalResources = [
    {
      id: 1,
      title: "W3Schools HTML Tutorial",
      description: "Complete HTML tutorial with examples and exercises",
      url: "https://www.w3schools.com/html/",
      category: "html",
      type: "Tutorial",
      difficulty: "Beginner",
      icon: faHtml5,
      color: "bg-orange-100 text-orange-600",
    },
    {
      id: 2,
      title: "W3Schools CSS Tutorial",
      description: "Learn CSS from basic to advanced with interactive examples",
      url: "https://www.w3schools.com/css/",
      category: "css",
      type: "Tutorial",
      difficulty: "Beginner",
      icon: faCss3Alt,
      color: "bg-blue-100 text-blue-600",
    },
    {
      id: 3,
      title: "JavaScript Guide - MDN",
      description: "Comprehensive JavaScript documentation and guide",
      url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide",
      category: "javascript",
      type: "Documentation",
      difficulty: "Intermediate",
      icon: faJsSquare,
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      id: 4,
      title: "Python Official Tutorial",
      description: "Official Python tutorial from python.org",
      url: "https://docs.python.org/3/tutorial/",
      category: "python",
      type: "Official Docs",
      difficulty: "Beginner",
      icon: faPython,
      color: "bg-green-100 text-green-600",
    },
    {
      id: 5,
      title: "React Documentation",
      description: "Official React documentation and learning resources",
      url: "https://react.dev/",
      category: "react",
      type: "Official Docs",
      difficulty: "Intermediate",
      icon: faReact,
      color: "bg-cyan-100 text-cyan-600",
    },
    {
      id: 6,
      title: "Node.js Getting Started",
      description: "Official Node.js guides and API documentation",
      url: "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs",
      category: "node",
      type: "Official Docs",
      difficulty: "Intermediate",
      icon: faNodeJs,
      color: "bg-green-100 text-green-500",
    },
    {
      id: 7,
      title: "SQL Tutorial - W3Schools",
      description: "Learn SQL for database management",
      url: "https://www.w3schools.com/sql/",
      category: "database",
      type: "Tutorial",
      difficulty: "Beginner",
      icon: faDatabase,
      color: "bg-purple-100 text-purple-600",
    },
    {
      id: 8,
      title: "Docker Get Started",
      description: "Official Docker tutorial and documentation",
      url: "https://docs.docker.com/get-started/",
      category: "devops",
      type: "Official Docs",
      difficulty: "Intermediate",
      icon: faDocker,
      color: "bg-blue-100 text-blue-500",
    },
  ];

  const filteredResources = externalResources.filter((resource) => {
    const matchesSearch =
      !searchTerm ||
      resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "all" || resource.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-100 text-green-800";
      case "Intermediate":
        return "bg-yellow-100 text-yellow-800";
      case "Advanced":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <FontAwesomeIcon
              icon={faBook}
              className="text-6xl mb-6 opacity-20"
            />
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Documentaries
              <br />
              <span className="text-primary-200">External Resources</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100 max-w-3xl mx-auto">
              Kumpulan resource pembelajaran eksternal terpilih dari berbagai
              sumber terpercaya untuk memperdalam pengetahuan programming Anda.
            </p>
          </div>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1 relative">
              <FontAwesomeIcon
                icon={faSearch}
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                placeholder="Cari resource, tutorial, atau dokumentasi..."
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
                    ? "bg-primary-600 text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <FontAwesomeIcon
                  icon={category.icon}
                  className={`mr-2 ${category.color || "text-current"}`}
                />
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Resources */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Resources
            </h2>
            <p className="text-xl text-gray-600">
              Resource pembelajaran terpilih dari berbagai platform terpercaya
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <FontAwesomeIcon
                  icon={faBook}
                  className="text-blue-600 text-xl"
                />
              </div>
              <div className="text-2xl font-bold text-gray-900">50+</div>
              <div className="text-sm text-gray-600">Tutorial Links</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <FontAwesomeIcon
                  icon={faExternalLinkAlt}
                  className="text-green-600 text-xl"
                />
              </div>
              <div className="text-2xl font-bold text-gray-900">20+</div>
              <div className="text-sm text-gray-600">Official Docs</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <FontAwesomeIcon
                  icon={faCode}
                  className="text-purple-600 text-xl"
                />
              </div>
              <div className="text-2xl font-bold text-gray-900">15+</div>
              <div className="text-sm text-gray-600">Languages</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <FontAwesomeIcon
                  icon={faFilter}
                  className="text-orange-600 text-xl"
                />
              </div>
              <div className="text-2xl font-bold text-gray-900">8+</div>
              <div className="text-sm text-gray-600">Categories</div>
            </div>
          </div>

          {/* Resources Grid */}
          {filteredResources.length > 0 ? (
            <>
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900">
                  {filteredResources.length} Resource
                  {filteredResources.length !== 1 ? "s" : ""} Found
                </h3>
                {searchTerm && (
                  <div className="text-sm text-gray-500">
                    Search results for "{searchTerm}"
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredResources.map((resource) => (
                  <div
                    key={resource.id}
                    className="bg-white rounded-xl shadow-lg overflow-hidden card-hover"
                  >
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div
                          className={`w-12 h-12 ${resource.color} rounded-lg flex items-center justify-center`}
                        >
                          <FontAwesomeIcon
                            icon={resource.icon}
                            className="text-xl"
                          />
                        </div>
                        <div className="flex gap-2">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getDifficultyColor(
                              resource.difficulty
                            )}`}
                          >
                            {resource.difficulty}
                          </span>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                            {resource.type}
                          </span>
                        </div>
                      </div>

                      <h3 className="text-xl font-semibold text-gray-900 mb-3">
                        {resource.title}
                      </h3>

                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {resource.description}
                      </p>

                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500 capitalize">
                          {resource.category}
                        </span>
                        <a
                          href={resource.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center"
                        >
                          <Button size="sm">
                            Visit Resource
                            <FontAwesomeIcon
                              icon={faExternalLinkAlt}
                              className="ml-2 text-sm"
                            />
                          </Button>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-16">
              <FontAwesomeIcon
                icon={faSearch}
                className="text-6xl text-gray-300 mb-4"
              />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                No resources found
              </h3>
              <p className="text-gray-500 mb-6">
                {searchTerm
                  ? `No resources match your search for "${searchTerm}"`
                  : "No resources available for this category"}
              </p>
              {searchTerm && (
                <Button onClick={() => setSearchTerm("")} variant="outline">
                  Clear Search
                </Button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Popular Platforms */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Popular Learning Platforms
            </h2>
            <p className="text-xl text-gray-600">
              Platform pembelajaran terpercaya yang kami rekomendasikan
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: "W3Schools",
                desc: "Web development tutorials",
                url: "https://w3schools.com",
              },
              {
                name: "MDN Web Docs",
                desc: "Mozilla Developer Network",
                url: "https://developer.mozilla.org",
              },
              {
                name: "freeCodeCamp",
                desc: "Free coding bootcamp",
                url: "https://freecodecamp.org",
              },
              {
                name: "Codecademy",
                desc: "Interactive coding lessons",
                url: "https://codecademy.com",
              },
            ].map((platform, index) => (
              <a
                key={index}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-200"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon
                    icon={faExternalLinkAlt}
                    className="text-primary-600 text-2xl"
                  />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {platform.name}
                </h3>
                <p className="text-gray-600 text-sm">{platform.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Punya Resource Favorit?
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            Bantu komunitas dengan merekomendasikan resource pembelajaran
            terbaik yang pernah Anda gunakan!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-white text-primary-600 hover:bg-gray-100"
            >
              Suggest Resource
            </Button>
            <Button variant="outlineWhite" size="lg">
              Browse Programs
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Documentaries;
