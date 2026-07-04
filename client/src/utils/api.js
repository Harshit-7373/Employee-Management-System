import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - Add JWT token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle 401 errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid - clear storage and redirect to login
      localStorage.removeItem('authToken');
      localStorage.removeItem('loggedInUser');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// Upload file to employee
export const uploadEmployeeDocument = async (employeeId, file) => {
  const formData = new FormData();
  formData.append('document', file);

  const token = localStorage.getItem('authToken');

  return axios.post(
    `${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/employees/${employeeId}/upload`,
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
        Authorization: `Bearer ${token}`
      }
    }
  );
};

// Get employee documents
export const getEmployeeDocuments = async (employeeId) => {
  return api.get(`/employees/${employeeId}/documents`);
};

// Delete employee document
export const deleteEmployeeDocument = async (employeeId, documentId) => {
  return api.delete(`/employees/${employeeId}/documents/${documentId}`);
};

// Get my documents (for logged-in employee)
export const getMyDocuments = async () => {
  const userData = JSON.parse(localStorage.getItem('loggedInUser'));
  const employeeId = userData?.id;

  if (!employeeId) {
    throw new Error('User ID not found');
  }

  return api.get(`/employees/${employeeId}/documents`);
};

// Update document status (for employee)
export const updateDocumentStatus = async (documentId, status) => {
  return api.patch(`/employees/documents/${documentId}/status`, { status });
};

export default api;
