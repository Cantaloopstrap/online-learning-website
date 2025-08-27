import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faHome, 
  faSearch, 
  faExclamationTriangle 
} from '@fortawesome/free-solid-svg-icons';
import Button from '../components/common/Button';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <FontAwesomeIcon 
            icon={faExclamationTriangle} 
            className="text-6xl text-gray-300 mb-4" 
          />
          <h1 className="text-9xl font-bold text-gray-300">404</h1>
        </div>
        
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Halaman Tidak Ditemukan
          </h2>
          <p className="text-gray-600">
            Maaf, halaman yang Anda cari tidak dapat ditemukan. 
            Mungkin halaman telah dipindahkan atau URL yang Anda masukkan salah.
          </p>
        </div>

        <div className="space-y-4">
          <Link to="/">
            <Button size="lg" className="w-full">
              <FontAwesomeIcon icon={faHome} className="mr-2" />
              Kembali ke Homepage
            </Button>
          </Link>
          
          <Link to="/programs">
            <Button variant="outline" size="lg" className="w-full">
              <FontAwesomeIcon icon={faSearch} className="mr-2" />
              Jelajahi Program
            </Button>
          </Link>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            Butuh bantuan? <Link to="/about" className="text-primary-600 hover:text-primary-700">Hubungi kami</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
