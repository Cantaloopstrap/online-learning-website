import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import { certificationsApi, programsApi } from "../services/apiService";
import LoadingSpinner from "../components/common/LoadingSpinner";
import ErrorMessage from "../components/common/ErrorMessage";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCertificate, faArrowLeft, faGraduationCap } from "@fortawesome/free-solid-svg-icons";

const CertificationDetail = () => {
  const { id } = useParams();
  const {
    data: certification,
    loading: certificationLoading,
    error: certificationError,
  } = useApi(() => certificationsApi.getById(id), [id]);

  const [programData, setProgramData] = useState(null);
  const [programLoading, setProgramLoading] = useState(false);

  useEffect(() => {
    const fetchProgramData = async () => {
      if (certification && certification.program_id) {
        setProgramLoading(true);
        try {
          const response = await programsApi.getById(certification.program_id);
          setProgramData(response.data.program);
        } catch (error) {
          console.error("Error fetching program data:", error);
        } finally {
          setProgramLoading(false);
        }
      }
    };

    fetchProgramData();
  }, [certification]);

  if (certificationLoading || programLoading) {
    return <LoadingSpinner size="xl" className="py-12" />;
  }

  if (certificationError) {
    return <ErrorMessage message="Failed to load certification details" />;
  }

  if (!certification) {
    return <ErrorMessage message="Certification not found" />;
  }

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden p-8 mb-8">
        <div className="flex items-center justify-center mb-6">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
            <FontAwesomeIcon icon={faCertificate} className="text-green-600 text-4xl" />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-center mb-4">{certification.title}</h1>
        
        {certification.issuer && (
          <p className="text-gray-600 text-center mb-6">
            Issued by: <span className="font-medium">{certification.issuer}</span>
          </p>
        )}

        {certification.description && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-3">Description</h2>
            <p className="text-gray-700">{certification.description}</p>
          </div>
        )}

        {programData && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-3">Related Program</h2>
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
              <div className="flex items-start">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                  <FontAwesomeIcon icon={faGraduationCap} className="text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-800 mb-1">{programData.title}</h3>
                  <p className="text-sm text-gray-600">{programData.description}</p>
                  <Link 
                    to={`/programs/${programData.id}`}
                    className="inline-block mt-3 text-primary-600 hover:text-primary-800 font-medium text-sm"
                  >
                    View Program Details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="border-t border-gray-100 pt-6 mt-6">
          <div className="flex justify-between items-center">
            <Link
              to={programData ? `/programs/${programData.id}` : "/programs"}
              className="inline-flex items-center text-primary-600 hover:text-primary-800 font-medium"
            >
              <FontAwesomeIcon icon={faArrowLeft} className="mr-2" />
              {programData ? "Back to Program" : "Back to Programs"}
            </Link>
            
            <a 
              href="#" 
              className="inline-flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-md transition-colors"
              onClick={(e) => {
                e.preventDefault();
                alert("Certificate download functionality would be implemented here.");
              }}
            >
              <FontAwesomeIcon icon={faCertificate} className="mr-2" />
              Download Certificate
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificationDetail;