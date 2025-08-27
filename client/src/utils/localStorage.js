// Local Storage utility functions for progress tracking

const STORAGE_KEYS = {
  PROGRESS: 'learning_progress',
  CERTIFICATES: 'certificates',
  USER_PROFILE: 'user_profile',
};

// Progress tracking functions
export const getProgress = (programId) => {
  const progress = localStorage.getItem(STORAGE_KEYS.PROGRESS);
  if (!progress) return { completedModules: [], completedCourses: [] };
  
  const parsed = JSON.parse(progress);
  return parsed[programId] || { completedModules: [], completedCourses: [] };
};

export const saveProgress = (programId, moduleId = null, courseId = null) => {
  const allProgress = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROGRESS) || '{}');
  
  if (!allProgress[programId]) {
    allProgress[programId] = { completedModules: [], completedCourses: [] };
  }
  
  if (moduleId && !allProgress[programId].completedModules.includes(moduleId)) {
    allProgress[programId].completedModules.push(moduleId);
  }
  
  if (courseId && !allProgress[programId].completedCourses.includes(courseId)) {
    allProgress[programId].completedCourses.push(courseId);
  }
  
  localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(allProgress));
};

export const calculateProgress = (programId, totalModules, totalCourses) => {
  const progress = getProgress(programId);
  const totalItems = totalModules + totalCourses;
  const completedItems = progress.completedModules.length + progress.completedCourses.length;
  
  return totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
};

// Certificate functions
export const saveCertificate = (programId, certificateData) => {
  const certificates = JSON.parse(localStorage.getItem(STORAGE_KEYS.CERTIFICATES) || '{}');
  certificates[programId] = {
    ...certificateData,
    earnedDate: new Date().toISOString(),
  };
  localStorage.setItem(STORAGE_KEYS.CERTIFICATES, JSON.stringify(certificates));
};

export const getCertificate = (programId) => {
  const certificates = JSON.parse(localStorage.getItem(STORAGE_KEYS.CERTIFICATES) || '{}');
  return certificates[programId] || null;
};

export const hasCertificate = (programId) => {
  return getCertificate(programId) !== null;
};

// User profile functions (for forum usage)
export const saveUserProfile = (userData) => {
  localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(userData));
};

export const getUserProfile = () => {
  const profile = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
  return profile ? JSON.parse(profile) : null;
};

export const clearUserData = () => {
  Object.values(STORAGE_KEYS).forEach(key => {
    localStorage.removeItem(key);
  });
};
