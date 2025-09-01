import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import { programsApi, onlineCoursesApi, modulesApi, certificationsApi } from "../services/apiService";
import LoadingSpinner from "../components/common/LoadingSpinner";
import ErrorMessage from "../components/common/ErrorMessage";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCode,
  faCertificate,
  faBookOpen,
  faPlay,
  faExternalLinkAlt,
  faCalendarAlt,
  faLevelUpAlt
} from "@fortawesome/free-solid-svg-icons";
import { faYoutube } from "@fortawesome/free-brands-svg-icons";

// Program detail page for /programs/:id
const ProgramDetail = () => {
  const { id } = useParams();
  
  // Fetch program data
  const {
    data: programData,
    loading: programLoading,
    error: programError,
    refetch: refetchProgram
  } = useApi(() => programsApi.getById(id), [id]);
  
  // Fetch online courses data
  const { 
    data: onlineCourses, 
    loading: coursesLoading,
    error: coursesError,
    refetch: refetchCourses 
  } = useApi(
    () => onlineCoursesApi.getByProgramId(id),
    [id]
  );
  
  // Fetch modules data
  const { 
    data: modulesList, 
    loading: modulesLoading,
    error: modulesError,
    refetch: refetchModules 
  } = useApi(
    () => modulesApi.getByProgramId(id),
    [id]
  );
  
  // Fetch certifications data
  const { 
    data: certificationsList, 
    loading: certificationsLoading,
    error: certificationsError,
    refetch: refetchCertifications 
  } = useApi(
    () => certificationsApi.getByProgramId(id),
    [id]
  );

  // Combined data state
  const [data, setData] = useState(null);

  // Combine data from all API calls
  useEffect(() => {
    if (programData) {
      // Create a combined data object with all API responses
      const combinedData = {
        program: programData.program,
        modules: modulesList || programData.modules || [],
        online_courses: onlineCourses || programData.courses || [],
        certifications: certificationsList || programData.certifications || []
      };
      setData(combinedData);
    }
  }, [programData, onlineCourses, modulesList, certificationsList]);

  // Handle retry for failed API calls
  const handleRetry = () => {
    refetchProgram();
    refetchCourses();
    refetchModules();
    refetchCertifications();
  };

  // Show loading spinner while data is being fetched
  if (programLoading || modulesLoading || certificationsLoading || coursesLoading) 
    return <LoadingSpinner size="xl" className="py-12" />;
  
  // Show error message if any API call fails
  if (programError || modulesError || coursesError || certificationsError)
    return (
      <ErrorMessage 
        message="Failed to load program details" 
        onRetry={handleRetry}
      />
    );
  
  // Show error message if program data is not found
  if (!data) return <ErrorMessage message="Program not found" />;

  const { program, modules, online_courses, certifications } = data;

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden p-6 mb-8">
        <h1 className="text-3xl font-bold mb-4">{program.title}</h1>
        <p className="text-gray-700 mb-6">{program.description}</p>
      </div>

      {/* Modules Section */}
      <section className="bg-white rounded-xl shadow-lg overflow-hidden p-6 mb-8">
        <div className="flex items-center mb-4">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
            <FontAwesomeIcon icon={faBookOpen} className="text-blue-600" />
          </div>
          <h2 className="text-2xl font-semibold">Modules</h2>
        </div>

        {modules && modules.length > 0 ? (
          <div className="space-y-4">
            {modules.map((mod) => (
              <div key={mod.id} className="border-b border-gray-100 pb-4 mb-4 last:border-0 last:mb-0 last:pb-0">
                <h3 className="text-lg font-medium text-gray-800 mb-2">{mod.title}</h3>
                {mod.description && (
                  <p className="text-gray-600 mb-2">{mod.description}</p>
                )}
                {mod.file_path && (
                  <a 
                    href={mod.file_path} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-primary-600 hover:text-primary-800 transition-colors text-sm font-medium mb-2"
                  >
                    <FontAwesomeIcon icon={faExternalLinkAlt} className="mr-1" />
                    Download Module Material
                  </a>
                )}
                <div className="flex items-center text-sm text-gray-500">
                  {mod.duration && (
                    <span className="mr-4">
                      <FontAwesomeIcon icon={faCalendarAlt} className="mr-1" />
                      {mod.duration}
                    </span>
                  )}
                  {mod.difficulty && (
                    <span className="mr-4">
                      <FontAwesomeIcon icon={faLevelUpAlt} className="mr-1" />
                      Level: {mod.difficulty}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No modules available.</p>
        )}
      </section>

      {/* Online Courses Section */}
      <section className="bg-white rounded-xl shadow-lg overflow-hidden p-6 mb-8">
        <div className="flex items-center mb-4">
          <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center mr-3">
            <FontAwesomeIcon icon={faYoutube} className="text-red-600" />
          </div>
          <h2 className="text-2xl font-semibold">Online Courses</h2>
        </div>

        {online_courses && online_courses.length > 0 ? (
          <ul className="list-none space-y-3">
            {online_courses.map((course) => (
              <li
                key={course.id}
                className="border border-gray-100 rounded-lg p-3 hover:border-red-200 hover:shadow-sm transition-all"
              >
                <a
                  href={course.youtube_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-primary-600 hover:text-primary-800 transition-colors"
                >
                  <FontAwesomeIcon
                    icon={faYoutube}
                    className="text-red-600 mr-2 text-xl"
                  />
                  <div>
                    <span className="font-medium block">{course.title}</span>
                    {course.description && (
                      <span className="text-sm text-gray-600 block mt-1">{course.description}</span>
                    )}
                    <span className="text-xs text-primary-600 flex items-center mt-1">
                      <FontAwesomeIcon icon={faExternalLinkAlt} className="mr-1" size="xs" />
                      Watch on YouTube
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No online courses available.</p>
        )}
      </section>

      {/* Certifications Section */}
      <section className="bg-white rounded-xl shadow-lg overflow-hidden p-6 mb-8">
        <div className="flex items-center mb-4">
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-3">
            <FontAwesomeIcon icon={faCertificate} className="text-green-600" />
          </div>
          <h2 className="text-2xl font-semibold">Certifications</h2>
        </div>

        {certifications && certifications.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certifications.map((cert) => (
              <div key={cert.id} className="bg-gray-50 rounded-lg p-4 border border-gray-100 hover:border-green-200 hover:shadow-md transition-all">
                <Link to={`/certifications/${cert.id}`} className="flex items-start">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                    <FontAwesomeIcon icon={faCertificate} className="text-green-600 text-sm" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-800 mb-1">{cert.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">Issued by: {cert.issuer || 'Online Learning Platform'}</p>
                    {cert.description && (
                      <p className="text-sm text-gray-600">{cert.description}</p>
                    )}
                    <span className="inline-block mt-2 text-primary-600 text-sm font-medium">View details</span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No certifications available.</p>
        )}
      </section>

      <div className="text-center">
        <Link
          to="/programs"
          className="inline-flex items-center text-primary-600 hover:text-primary-800 font-medium"
        >
          &larr; Back to Programs
        </Link>
      </div>
    </div>
  );
};

export default ProgramDetail;
