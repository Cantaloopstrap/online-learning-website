import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faCheckCircle, 
  faTimesCircle, 
  faSpinner, 
  faPlay,
  faRefresh,
  faDatabase,
  faServer,
  faNetworkWired
} from '@fortawesome/free-solid-svg-icons';
import Button from '../components/common/Button';
import axios from 'axios';

const ApiTest = () => {
  const [results, setResults] = useState({});
  const [loading, setLoading] = useState(false);
  const [currentTest, setCurrentTest] = useState('');

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api';

  const endpoints = [
    { name: 'Health Check', path: '/health', method: 'GET' },
    { name: 'Programs', path: '/programs', method: 'GET' },
    { name: 'Roadmaps', path: '/roadmaps', method: 'GET' },
    { name: 'Forums', path: '/forums', method: 'GET' },
    { name: 'About', path: '/about', method: 'GET' },
    { name: 'Contacts', path: '/contacts', method: 'GET' },
    { name: 'Documentaries', path: '/documentaries', method: 'GET' },
    { name: 'Community Links', path: '/community', method: 'GET' },
    { name: 'Users', path: '/users', method: 'GET' },
  ];

  const testEndpoint = async (endpoint) => {
    setCurrentTest(endpoint.name);
    const startTime = Date.now();
    
    try {
      const response = await axios({
        method: endpoint.method,
        url: `${API_BASE_URL}${endpoint.path}`,
        timeout: 5000,
      });
      
      const endTime = Date.now();
      const responseTime = endTime - startTime;
      
      return {
        status: 'success',
        statusCode: response.status,
        dataCount: Array.isArray(response.data) ? response.data.length : 1,
        responseTime,
        data: response.data,
      };
    } catch (error) {
      const endTime = Date.now();
      const responseTime = endTime - startTime;
      
      return {
        status: 'error',
        statusCode: error.response?.status || 'N/A',
        error: error.message,
        responseTime,
        details: error.response?.data || error.toString(),
      };
    }
  };

  const runAllTests = async () => {
    setLoading(true);
    setResults({});
    
    const newResults = {};
    
    for (const endpoint of endpoints) {
      const result = await testEndpoint(endpoint);
      newResults[endpoint.name] = result;
      setResults({ ...newResults });
    }
    
    setCurrentTest('');
    setLoading(false);
  };

  const runSingleTest = async (endpoint) => {
    setLoading(true);
    const result = await testEndpoint(endpoint);
    setResults(prev => ({ ...prev, [endpoint.name]: result }));
    setCurrentTest('');
    setLoading(false);
  };

  const clearResults = () => {
    setResults({});
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'success': return 'text-green-600';
      case 'error': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'success': return faCheckCircle;
      case 'error': return faTimesCircle;
      default: return faSpinner;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center">
                <FontAwesomeIcon icon={faNetworkWired} className="mr-3 text-primary-600" />
                API Connectivity Test
              </h1>
              <p className="mt-2 text-gray-600">
                Testing connections to backend API endpoints
              </p>
            </div>
            <div className="flex gap-3">
              <Button
                onClick={clearResults}
                variant="outline"
                icon={faRefresh}
                disabled={loading || Object.keys(results).length === 0}
              >
                Clear Results
              </Button>
              <Button
                onClick={runAllTests}
                loading={loading}
                icon={faPlay}
                disabled={loading}
              >
                Run All Tests
              </Button>
            </div>
          </div>

          {/* API Configuration Info */}
          <div className="bg-gray-100 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-gray-700 mb-2 flex items-center">
              <FontAwesomeIcon icon={faServer} className="mr-2" />
              API Configuration
            </h3>
            <div className="space-y-1 text-sm font-mono">
              <p>Base URL: <span className="text-primary-600">{API_BASE_URL}</span></p>
              <p>Environment: <span className="text-primary-600">{import.meta.env.MODE}</span></p>
            </div>
          </div>

          {/* Endpoints Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {endpoints.map((endpoint) => {
              const result = results[endpoint.name];
              const isCurrentTest = currentTest === endpoint.name;
              
              return (
                <div
                  key={endpoint.name}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-semibold text-gray-900">{endpoint.name}</h4>
                      <p className="text-sm text-gray-500 font-mono">
                        {endpoint.method} {endpoint.path}
                      </p>
                    </div>
                    <Button
                      size="xs"
                      variant="ghost"
                      onClick={() => runSingleTest(endpoint)}
                      disabled={loading}
                      loading={isCurrentTest}
                    >
                      Test
                    </Button>
                  </div>

                  {result && (
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      <div className="flex items-center justify-between mb-2">
                        <span className={`flex items-center ${getStatusColor(result.status)}`}>
                          <FontAwesomeIcon 
                            icon={getStatusIcon(result.status)} 
                            className="mr-2" 
                          />
                          {result.status === 'success' ? 'Success' : 'Failed'}
                        </span>
                        <span className="text-sm text-gray-500">
                          {result.responseTime}ms
                        </span>
                      </div>
                      
                      {result.status === 'success' ? (
                        <div className="text-sm">
                          <p className="text-gray-600">
                            Status: <span className="font-semibold">{result.statusCode}</span>
                          </p>
                          <p className="text-gray-600">
                            Records: <span className="font-semibold">{result.dataCount}</span>
                          </p>
                        </div>
                      ) : (
                        <div className="text-sm">
                          <p className="text-red-600">
                            Error: {result.error}
                          </p>
                          {result.statusCode !== 'N/A' && (
                            <p className="text-gray-600">
                              Status: <span className="font-semibold">{result.statusCode}</span>
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Summary */}
          {Object.keys(results).length > 0 && (
            <div className="mt-8 p-4 bg-gray-100 rounded-lg">
              <h3 className="font-semibold text-gray-700 mb-3 flex items-center">
                <FontAwesomeIcon icon={faDatabase} className="mr-2" />
                Test Summary
              </h3>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-green-600">
                    {Object.values(results).filter(r => r.status === 'success').length}
                  </p>
                  <p className="text-sm text-gray-600">Passed</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-red-600">
                    {Object.values(results).filter(r => r.status === 'error').length}
                  </p>
                  <p className="text-sm text-gray-600">Failed</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-700">
                    {Object.keys(results).length}
                  </p>
                  <p className="text-sm text-gray-600">Total Tests</p>
                </div>
              </div>
              
              {Object.values(results).some(r => r.status === 'error') && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded">
                  <p className="text-sm text-red-800">
                    <strong>Note:</strong> Some tests failed. Make sure the backend server is running on port 4000.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ApiTest;
