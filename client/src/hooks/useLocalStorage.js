import { useState, useEffect } from 'react';

// Custom hook for localStorage with React state synchronization
export const useLocalStorage = (key, initialValue) => {
  // Get value from localStorage on component mount
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Update localStorage when state changes
  const setValue = (value) => {
    try {
      // Allow value to be a function so we have the same API as useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  // Remove item from localStorage
  const removeValue = () => {
    try {
      window.localStorage.removeItem(key);
      setStoredValue(initialValue);
    } catch (error) {
      console.error(`Error removing localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue, removeValue];
};

// Hook specifically for progress tracking
export const useProgress = (programId) => {
  const [progress, setProgress] = useLocalStorage('learning_progress', {});
  
  const programProgress = progress[programId] || { 
    completedModules: [], 
    completedCourses: [] 
  };

  const updateProgress = (moduleId = null, courseId = null) => {
    setProgress(prev => {
      const updated = { ...prev };
      if (!updated[programId]) {
        updated[programId] = { completedModules: [], completedCourses: [] };
      }
      
      if (moduleId && !updated[programId].completedModules.includes(moduleId)) {
        updated[programId].completedModules.push(moduleId);
      }
      
      if (courseId && !updated[programId].completedCourses.includes(courseId)) {
        updated[programId].completedCourses.push(courseId);
      }
      
      return updated;
    });
  };

  const calculateProgressPercentage = (totalModules, totalCourses) => {
    const totalItems = totalModules + totalCourses;
    const completedItems = programProgress.completedModules.length + programProgress.completedCourses.length;
    return totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
  };

  const resetProgress = () => {
    setProgress(prev => {
      const updated = { ...prev };
      delete updated[programId];
      return updated;
    });
  };

  return {
    progress: programProgress,
    updateProgress,
    calculateProgressPercentage,
    resetProgress
  };
};
