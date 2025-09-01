import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import { roadmapsApi } from "../services/apiService";
import LoadingSpinner from "../components/common/LoadingSpinner";
import ErrorMessage from "../components/common/ErrorMessage";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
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
  faChartBar,
  faBookOpen,
  faGraduationCap,
} from "@fortawesome/free-solid-svg-icons";
import { parseRoadmapSteps } from "../utils/helpers";

// Roadmap detail page for /roadmap/:id
const RoadmapDetail = () => {
  const { id } = useParams();
  const {
    data: roadmapData,
    loading,
    error,
    refetch,
  } = useApi(() => roadmapsApi.getById(id), [id]);

  if (loading) return <LoadingSpinner size="xl" className="py-12" />;
  if (error)
    return (
      <ErrorMessage
        message="Failed to load roadmap details"
        onRetry={refetch}
      />
    );
  if (!roadmapData) return <ErrorMessage message="Roadmap not found" />;

  // Parse steps from roadmap data
  const steps = parseRoadmapSteps(roadmapData.steps);

  // Get appropriate icon for the career path
  const getIconForPath = (pathName) => {
    const name = pathName.toLowerCase();
    if (
      name.includes("web") ||
      name.includes("frontend") ||
      name.includes("fullstack")
    )
      return faCode;
    if (name.includes("mobile")) return faMobile;
    if (name.includes("data") || name.includes("scientist")) return faChartBar;
    if (name.includes("devops")) return faServer;
    if (name.includes("security")) return faShieldAlt;
    if (name.includes("design") || name.includes("ui")) return faPalette;
    if (name.includes("machine") || name.includes("ai")) return faRobot;
    return faLaptopCode;
  };

  // Get appropriate color for the career path
  const getColorForPath = (pathName) => {
    const name = pathName.toLowerCase();
    if (
      name.includes("web") ||
      name.includes("frontend") ||
      name.includes("fullstack")
    )
      return "from-blue-500 to-blue-600";
    if (name.includes("mobile")) return "from-purple-500 to-purple-600";
    if (name.includes("data") || name.includes("scientist"))
      return "from-green-500 to-green-600";
    if (name.includes("devops")) return "from-orange-500 to-orange-600";
    if (name.includes("security")) return "from-red-500 to-red-600";
    if (name.includes("design") || name.includes("ui"))
      return "from-pink-500 to-pink-600";
    if (name.includes("machine") || name.includes("ai"))
      return "from-indigo-500 to-indigo-600";
    return "from-gray-500 to-gray-600";
  };

  const icon = getIconForPath(roadmapData.career_path);
  const color = getColorForPath(roadmapData.career_path);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className={`bg-gradient-to-r ${color} text-white py-20 relative overflow-hidden`}>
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
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center mb-8">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-xl flex items-center justify-center mr-8 shadow-lg mb-4 md:mb-0">
              <FontAwesomeIcon icon={icon} className="text-4xl" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold">
                {roadmapData.career_path}
              </h1>
              <p className="text-xl opacity-90 mt-2">
                {steps.length} Tahapan Pembelajaran
              </p>
            </div>
          </div>
          <p className="text-2xl text-white text-opacity-90 mt-6 max-w-3xl leading-relaxed">
            {roadmapData.description ||
              "Roadmap pembelajaran terstruktur untuk karir di bidang teknologi."}
          </p>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-xl overflow-hidden p-8 mb-8 border border-gray-100">
            <h2 className="text-3xl font-bold mb-8 flex items-center text-primary-700">
              <FontAwesomeIcon
                icon={faRoute}
                className="mr-4 text-primary-600 text-2xl"
              />
              Learning Path
            </h2>

            <div className="space-y-12">
              {steps.map((step, index) => (
                <div key={step.id} className="relative">
                  {/* Connector Line */}
                  {index < steps.length - 1 && (
                    <div className="absolute left-8 top-14 bottom-0 w-1 bg-primary-100 z-0"></div>
                  )}

                  <div className="relative z-10 flex items-start hover:transform hover:translate-x-1 transition-transform duration-200">
                    {/* Step Number */}
                    <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-full flex items-center justify-center text-xl font-bold flex-shrink-0 mr-6 shadow-md">
                      {step.id}
                    </div>

                    {/* Step Content */}
                    <div className="flex-1 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                      <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                        {step.title}
                      </h3>
                      <p className="text-gray-700 mb-4 text-lg leading-relaxed">{step.description}</p>

                      {/* Resources */}
                      {step.resources && step.resources.length > 0 && (
                        <div className="mt-4 bg-primary-50 p-5 rounded-lg border-l-4 border-primary-500">
                          <h4 className="text-base font-semibold text-primary-700 mb-3 flex items-center">
                            <FontAwesomeIcon
                              icon={faGraduationCap}
                              className="text-primary-600 mr-2"
                            />
                            Recommended Resources:
                          </h4>
                          <ul className="space-y-3">
                            {step.resources.map((resource, i) => (
                              <li key={i} className="flex items-start bg-white p-3 rounded-md shadow-sm">
                                <FontAwesomeIcon
                                  icon={faBookOpen}
                                  className="text-primary-500 mt-1 mr-3 text-lg"
                                />
                                <span className="text-gray-700 text-base">
                                  {resource}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Related Programs Section */}
          <div className="bg-white rounded-xl shadow-xl overflow-hidden p-8 mb-8 border border-gray-100">
            <h2 className="text-3xl font-bold mb-6 flex items-center text-primary-700">
              <FontAwesomeIcon
                icon={faGraduationCap}
                className="mr-4 text-primary-600 text-2xl"
              />
              Related Programs
            </h2>

            <p className="text-gray-700 mb-6 text-lg leading-relaxed">
              Explore our curated programs that align with this career path:
            </p>

            <div className="mt-6">
              <Link
                to="/programs"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white text-lg font-medium rounded-lg hover:from-primary-600 hover:to-primary-700 transition-colors shadow-md hover:shadow-lg"
              >
                View Programs
                <FontAwesomeIcon icon={faChevronRight} className="ml-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="text-center py-12 bg-white">
        <Link
          to="/roadmap"
          className="inline-flex items-center text-primary-600 hover:text-primary-800 font-medium text-lg px-6 py-3 border border-primary-200 rounded-lg hover:bg-primary-50 transition-all duration-300"
        >
          &larr; Back to Roadmaps
        </Link>
      </div>
    </div>
  );
};

export default RoadmapDetail;
