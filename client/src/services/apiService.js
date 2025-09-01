import api from './api';

// Programs API
export const programsApi = {
  getAll: () => api.get('/programs'),
  getById: (id) => api.get(`/programs/${id}`),
  getModules: (id) => api.get(`/programs/${id}/modules`),
  getCourses: (id) => api.get(`/programs/${id}/courses`),
  getCertification: (id) => api.get(`/programs/${id}/certification`),
};

// Modules API
export const modulesApi = {
  getAll: () => api.get('/modules'),
  getById: (id) => api.get(`/modules/${id}`),
  getByProgramId: (programId) => api.get(`/modules/program/${programId}`),
};

// Certifications API
export const certificationsApi = {
  getAll: () => api.get('/certifications'),
  getById: (id) => api.get(`/certifications/${id}`),
  getByProgramId: (programId) => api.get(`/certifications/program/${programId}`),
};

// Roadmaps API
export const roadmapsApi = {
  getAll: () => api.get('/roadmaps'),
  getById: (id) => api.get(`/roadmaps/${id}`),
};

// Forums API
export const forumsApi = {
  getAll: () => api.get('/forums'),
  getById: (id) => api.get(`/forums/${id}`),
  getPosts: (id) => api.get(`/forums/${id}/posts`),
};

// Posts API
export const postsApi = {
  getAll: () => api.get('/posts'),
  getById: (id) => api.get(`/posts/${id}`),
  create: (data) => api.post('/posts', data),
  update: (id, data) => api.put(`/posts/${id}`, data),
  delete: (id) => api.delete(`/posts/${id}`),
};

// Comments API
export const commentsApi = {
  getByPostId: (postId) => api.get(`/posts/${postId}/comments`),
  create: (data) => api.post('/comments', data),
  update: (id, data) => api.put(`/comments/${id}`, data),
  delete: (id) => api.delete(`/comments/${id}`),
};

// About Us API
export const aboutApi = {
  get: () => api.get('/about'),
};

// Contact API
export const contactApi = {
  get: () => api.get('/contacts'),
};

// Documentaries API
export const documentariesApi = {
  getAll: () => api.get('/documentaries'),
  getById: (id) => api.get(`/documentaries/${id}`),
};

// Community API
export const communityApi = {
  getLinks: () => api.get('/community'),
};

// Users API (for forum usage)
export const usersApi = {
  getAll: () => api.get('/users'),
  create: (data) => api.post('/users', data),
};

// Online Courses API
export const onlineCoursesApi = {
  getAll: () => api.get('/online-courses'),
  getByProgramId: (programId) => api.get(`/online-courses/program/${programId}`),
};
