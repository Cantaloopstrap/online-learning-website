// Helper utility functions

// Format date to readable string
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

// Format date for certificate (more formal)
export const formatCertificateDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

// Truncate text with ellipsis
export const truncateText = (text, maxLength = 150) => {
  if (!text) return '';
  return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
};

// Extract YouTube video ID from URL
export const extractYouTubeId = (url) => {
  const match = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
  return match ? match[1] : null;
};

// Generate YouTube embed URL
export const getYouTubeEmbedUrl = (url) => {
  const videoId = extractYouTubeId(url);
  return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
};

// Debounce function for search
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Scroll to top function
export const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
};

// Generate slug from title
export const generateSlug = (text) => {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .trim();
};

// Check if user is at bottom of page
export const isAtBottom = () => {
  return window.innerHeight + window.scrollY >= document.body.offsetHeight - 1000;
};

// Copy text to clipboard
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    console.error('Failed to copy text: ', err);
    return false;
  }
};

// Parse roadmap steps from string or array
export const parseRoadmapSteps = (steps) => {
  if (!steps) return [];
  
  // If steps is already an array, return formatted array
  if (Array.isArray(steps)) {
    return steps.map((step, index) => ({
      id: index + 1,
      title: typeof step === 'string' ? step.trim().replace(/^\d+\.\s*/, '') : step.title || `Step ${index + 1}`,
      completed: step.completed || false
    }));
  }
  
  // If steps is a string, split by arrow and format
  if (typeof steps === 'string') {
    return steps.split('->').map((step, index) => ({
      id: index + 1,
      title: step.trim().replace(/^\d+\.\s*/, ''),
      completed: false
    }));
  }
  
  // If steps is an object but not an array, return empty array
  return [];
};

// Get progress color based on percentage
export const getProgressColor = (percentage) => {
  if (percentage === 0) return 'bg-gray-200';
  if (percentage < 25) return 'bg-red-500';
  if (percentage < 50) return 'bg-yellow-500';
  if (percentage < 75) return 'bg-blue-500';
  return 'bg-green-500';
};

// Format number with commas
export const formatNumber = (num) => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

// Check if URL is valid
export const isValidUrl = (string) => {
  try {
    new URL(string);
    return true;
  } catch (_) {
    return false;
  }
};

// Generate random ID
export const generateId = () => {
  return Math.random().toString(36).substr(2, 9);
};
