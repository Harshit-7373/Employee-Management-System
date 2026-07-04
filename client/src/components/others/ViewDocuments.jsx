import React, { useState, useEffect } from 'react';
import { getEmployeeDocuments, deleteEmployeeDocument } from '../../utils/api';

const ViewDocuments = ({ employees }) => {
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [employeeInfo, setEmployeeInfo] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const API_BASE_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';

  const fetchDocuments = async (employeeId) => {
    if (!employeeId) return;

    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const response = await getEmployeeDocuments(employeeId);
      setDocuments(response.data.data.documents || []);
      setEmployeeInfo({
        name: response.data.data.employeeName,
        email: response.data.data.employeeEmail
      });
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to fetch documents';
      setMessage({ type: 'error', text: errorMessage });
      setDocuments([]);
      setEmployeeInfo(null);
    } finally {
      setLoading(false);
    }
  };

  const handleEmployeeChange = (e) => {
    const employeeId = e.target.value;
    setSelectedEmployee(employeeId);
    if (employeeId) {
      fetchDocuments(employeeId);
    } else {
      setDocuments([]);
      setEmployeeInfo(null);
    }
  };

  const handleDelete = async (documentId) => {
    if (!window.confirm('Are you sure you want to delete this document?')) {
      return;
    }

    setDeletingId(documentId);

    try {
      await deleteEmployeeDocument(selectedEmployee, documentId);
      setMessage({ type: 'success', text: 'Document deleted successfully' });
      fetchDocuments(selectedEmployee);
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to delete document';
      setMessage({ type: 'error', text: errorMessage });
    } finally {
      setDeletingId(null);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return date.toLocaleDateString('en-US', options);
  };

  const getFileIcon = (mimeType, originalName) => {
    if (mimeType === 'application/pdf') {
      return (
        <div className='bg-red-500/20 p-3 rounded-lg border border-red-500/50'>
          <svg className='w-8 h-8 text-red-500' fill='currentColor' viewBox='0 0 20 20'>
            <path fillRule='evenodd' d='M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z' clipRule='evenodd' />
          </svg>
        </div>
      );
    }
    return (
      <div className='bg-green-500/20 p-3 rounded-lg border border-green-500/50'>
        <svg className='w-8 h-8 text-green-500' fill='currentColor' viewBox='0 0 20 20'>
          <path fillRule='evenodd' d='M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z' clipRule='evenodd' />
        </svg>
      </div>
    );
  };

  return (
    <div className='bg-gradient-to-br from-[#1c1c1c] to-[#252525] p-6 rounded-xl mt-5 shadow-2xl border border-gray-800'>
      <div className='flex items-center gap-3 mb-6'>
        <div className='bg-blue-500 p-3 rounded-lg'>
          <svg className='w-6 h-6 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' />
          </svg>
        </div>
        <div>
          <h2 className='text-2xl font-bold text-white'>Employee Documents</h2>
          <p className='text-sm text-gray-400'>View, download and manage employee documents</p>
        </div>
      </div>

      <div className='space-y-5'>
        <div className='space-y-2'>
          <label className='text-sm font-semibold text-gray-300 flex items-center gap-2'>
            <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
              <path d='M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z' />
            </svg>
            Select Employee
          </label>
          <select
            value={selectedEmployee}
            onChange={handleEmployeeChange}
            className='w-full px-4 py-3 rounded-lg bg-[#2c2c2c] text-white border-2 border-gray-700 focus:outline-none focus:border-blue-500  '
          >
            <option value=''>Choose an employee...</option>
            {employees && employees.map((employee) => (
              <option key={employee.id} value={employee.id}>
                {employee.firstName} ({employee.email})
              </option>
            ))}
          </select>
        </div>

        {message.text && (
          <div className={`p-4 rounded-lg flex items-center gap-3  ${
            message.type === 'success'
              ? 'bg-green-500/20 border border-green-500 text-green-400'
              : 'bg-red-500/20 border border-red-500 text-red-400'
          }`}>
            {message.type === 'success' ? (
              <svg className='w-5 h-5 flex-shrink-0' fill='currentColor' viewBox='0 0 20 20'>
                <path fillRule='evenodd' d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z' clipRule='evenodd' />
              </svg>
            ) : (
              <svg className='w-5 h-5 flex-shrink-0' fill='currentColor' viewBox='0 0 20 20'>
                <path fillRule='evenodd' d='M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z' clipRule='evenodd' />
              </svg>
            )}
            <span className='font-medium'>{message.text}</span>
          </div>
        )}

        {loading && (
          <div className='flex flex-col items-center justify-center py-16'>
            <svg className=' h-12 w-12 text-emerald-500 mb-4' fill='none' viewBox='0 0 24 24'>
              <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'></circle>
              <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'></path>
            </svg>
            <p className='text-white font-semibold'>Loading documents...</p>
          </div>
        )}

        {!loading && employeeInfo && (
          <div className='bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/30 p-5 rounded-lg'>
            <div className='flex items-center gap-3'>
              <div className='bg-blue-500 p-3 rounded-full'>
                <svg className='w-6 h-6 text-white' fill='currentColor' viewBox='0 0 20 20'>
                  <path fillRule='evenodd' d='M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z' clipRule='evenodd' />
                </svg>
              </div>
              <div>
                <p className='text-white text-lg font-bold'>{employeeInfo.name}</p>
                <p className='text-gray-300 text-sm flex items-center gap-1'>
                  <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
                    <path d='M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z' />
                    <path d='M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z' />
                  </svg>
                  {employeeInfo.email}
                </p>
              </div>
              <div className='ml-auto bg-blue-500/20 px-4 py-2 rounded-lg border border-blue-500'>
                <p className='text-blue-300 text-sm font-semibold'>
                  {documents.length} {documents.length === 1 ? 'Document' : 'Documents'}
                </p>
              </div>
            </div>
          </div>
        )}

        {!loading && selectedEmployee && documents.length === 0 && (
          <div className='flex flex-col items-center justify-center py-16 text-gray-400'>
            <svg className='w-20 h-20 mb-4 opacity-50' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' />
            </svg>
            <p className='text-lg font-semibold mb-1'>No documents found</p>
            <p className='text-sm'>Upload a document to get started</p>
          </div>
        )}

        {!loading && documents.length > 0 && (
          <div className='grid grid-cols-1 gap-4'>
            {documents.map((doc, index) => (
              <div
                key={doc._id}
                className='bg-[#2c2c2c] border-2 border-gray-700 rounded-xl p-5 '
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className='flex items-start gap-4'>
                  {getFileIcon(doc.mimeType, doc.originalName)}

                  <div className='flex-1 min-w-0'>
                    <h3 className='text-white font-bold text-lg mb-1 truncate'>
                      {doc.originalName}
                    </h3>

                    <div className='flex flex-wrap items-center gap-3 text-sm text-gray-400 mb-3'>
                      <span className='flex items-center gap-1'>
                        <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
                          <path fillRule='evenodd' d='M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V8a2 2 0 00-2-2h-5L9 4H4zm7 5a1 1 0 10-2 0v1H8a1 1 0 100 2h1v1a1 1 0 102 0v-1h1a1 1 0 100-2h-1V9z' clipRule='evenodd' />
                        </svg>
                        {formatFileSize(doc.size)}
                      </span>
                      <span className='flex items-center gap-1'>
                        <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
                          <path fillRule='evenodd' d='M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z' clipRule='evenodd' />
                        </svg>
                        {doc.uploadedBy}
                      </span>
                      <span className='flex items-center gap-1'>
                        <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
                          <path fillRule='evenodd' d='M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z' clipRule='evenodd' />
                        </svg>
                        {formatDate(doc.uploadedAt)}
                      </span>
                    </div>

                    <div className='flex flex-wrap gap-2'>
                      <a
                        href={`${API_BASE_URL}/uploads/${doc.filename}`}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-semibold  flex items-center gap-2 shadow-md'
                      >
                        <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 12a3 3 0 11-6 0 3 3 0 016 0z' />
                          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z' />
                        </svg>
                        View
                      </a>
                      <a
                        href={`${API_BASE_URL}/uploads/${doc.filename}`}
                        download={doc.originalName}
                        className='px-4 py-2 bg-emerald-500 text-white rounded-lg text-sm font-semibold  flex items-center gap-2 shadow-md'
                      >
                        <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4' />
                        </svg>
                        Download
                      </a>
                      <button
                        onClick={() => handleDelete(doc._id)}
                        disabled={deletingId === doc._id}
                        className={`px-4 py-2 rounded-lg text-sm font-semibold  flex items-center gap-2 shadow-md ${
                          deletingId === doc._id
                            ? 'bg-gray-600 cursor-not-allowed'
                            : 'bg-red-500 text-white'
                        }`}
                      >
                        {deletingId === doc._id ? (
                          <>
                            <svg className=' h-4 w-4' fill='none' viewBox='0 0 24 24'>
                              <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'></circle>
                              <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'></path>
                            </svg>
                            Deleting...
                          </>
                        ) : (
                          <>
                            <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16' />
                            </svg>
                            Delete
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewDocuments;
