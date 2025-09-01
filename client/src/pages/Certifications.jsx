import React from "react";
import { Link } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import { certificationsApi } from "../services/apiService";
import LoadingSpinner from "../components/common/LoadingSpinner";
import ErrorMessage from "../components/common/ErrorMessage";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCertificate, faSearch } from "@fortawesome/free-solid-svg-icons";

const Certifications = () => {
  const {
    data: certifications,
    loading,
    error,
  } = useApi(() => certificationsApi.getAll(), []);

  const [searchTerm, setSearchTerm] = React.useState("");

  const filteredCertifications = React.useMemo(() => {
    if (!certifications) return [];
    return certifications.filter((cert) =>
      cert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (cert.issuer && cert.issuer.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (cert.program_title && cert.program_title.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [certifications, searchTerm]);

  if (loading) return <LoadingSpinner size="xl" className="py-12" />;
  if (error) return <ErrorMessage message="Failed to load certifications" />;

  return (
    <div className="max-w-6xl mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Available Certifications</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Browse all available certifications across our learning programs. Earn
          certificates by completing the required modules and assessments.
        </p>
      </div>

      {/* Search Bar */}
      <div className="max-w-md mx-auto mb-10">
        <div className="relative">
          <input
            type="text"
            placeholder="Search certifications..."
            className="w-full px-4 py-3 pl-12 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <FontAwesomeIcon
            icon={faSearch}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
          />
        </div>
      </div>

      {filteredCertifications.length === 0 ? (
        <div className="text-center py-10">
          <FontAwesomeIcon
            icon={faCertificate}
            className="text-gray-300 text-5xl mb-4"
          />
          <p className="text-gray-500 text-xl">
            No certifications found matching your search.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCertifications.map((cert) => (
            <Link
              key={cert.id}
              to={`/certifications/${cert.id}`}
              className="block bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                    <FontAwesomeIcon
                      icon={faCertificate}
                      className="text-green-600 text-xl"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">
                      {cert.title}
                    </h3>
                    {cert.program_title && (
                      <p className="text-sm text-primary-600">
                        {cert.program_title}
                      </p>
                    )}
                  </div>
                </div>
                {cert.issuer && (
                  <p className="text-gray-600 mb-3">
                    <span className="font-medium">Issued by:</span> {cert.issuer}
                  </p>
                )}
                {cert.description && (
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {cert.description}
                  </p>
                )}
                <div className="mt-4 text-right">
                  <span className="inline-block text-primary-600 font-medium hover:text-primary-700">
                    View Details →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Certifications;