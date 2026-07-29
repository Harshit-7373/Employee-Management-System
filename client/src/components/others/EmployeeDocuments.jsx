import React, { useState, useEffect } from 'react';
import { getMyDocuments, updateDocumentStatus } from '../../utils/api';

const EmployeeDocuments = ({ employeeId }) => {
  const [documents, setDocuments] = useState([]);
  const [filteredDocuments, setFilteredDocuments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [filter, setFilter] = useState('all');
  const [updatingId, setUpdatingId] = useState(null);

  const API_BASE_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';

  useEffect(() => {
    if (employeeId) {
      fetchDocuments();
    }
  }, [employeeId]);

  useEffect(() => {
    filterDocuments();
  }, [documents, filter]);

  const fetchDocuments = async () => {
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const response = await getMyDocuments();
      const docs = response.data.data.documents || [];
      console.log('Fetched documents:', docs);
      setDocuments(docs);
    } catch (error) {
      console.error('Error fetching documents:', error);
      const errorMessage = error.response?.data?.message || 'Failed to fetch documents';
      setMessage({ type: 'error', text: errorMessage });
      setDocuments([]);
    } finally {
      setLoading(false);
    }
  };

  const filterDocuments = () => {
    if (filter === 'all') {
      setFilteredDocuments(documents);
    } else {
      setFilteredDocuments(documents.filter(doc => doc.status === filter));
    }
  };

  const handleStatusUpdate = async (documentId, newStatus) => {
    setUpdatingId(documentId);
    setMessage({ type: '', text: '' });

    try {
      await updateDocumentStatus(documentId, newStatus);
      setMessage({
        type: 'success',
        text: `Document marked as ${newStatus}`
      });
      await fetchDocuments();
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to update document status';
      setMessage({ type: 'error', text: errorMessage });
    } finally {
      setUpdatingId(null);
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

  const getFileIcon = (mimeType) => {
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

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: {
        bg: 'bg-yellow-500/20',
        border: 'border-yellow-500',
        text: 'text-yellow-500',
        label: 'Pending'
      },
      accepted: {
        bg: 'bg-green-500/20',
        border: 'border-green-500',
        text: 'text-green-400',
        label: 'Accepted'
      },
      failed: {
        bg: 'bg-red-500/20',
        border: 'border-red-500',
        text: 'text-red-400',
        label: 'Failed'
      }
    };

    const config = statusConfig[status] || statusConfig.pending;

    return (
      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${config.bg} ${config.border} ${config.text}`}>
        {config.label}
      </span>
    );
  };

  const getFilterCount = (filterType) => {
    if (filterType === 'all') return documents.length;
    return documents.filter(doc => doc.status === filterType).length;
  };

  return (
    <div className='bg-gradient-to-br from-[#1c1c1c] to-[#252525] p-6 rounded-xl mt-5 shadow-2xl border border-gray-800'>
      <div className='flex items-center gap-3 mb-6'>
        <div className='bg-purple-500 p-3 rounded-lg'>
          <svg className='w-6 h-6 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' />
          </svg>
        </div>
        <div>
          <h2 className='text-2xl font-bold text-white'>My Documents</h2>
          <p className='text-sm text-gray-400'>View and manage documents uploaded by admin</p>
        </div>
      </div>

      <div className='flex flex-wrap gap-3 mb-5'>
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg font-semibold flex items-center gap-2 ${
            filter === 'all'
              ? 'bg-blue-500 text-white shadow-lg'
              : 'bg-[#2c2c2c] text-gray-300 border border-gray-700'
          }`}
        >
          <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
            <path fillRule='evenodd' d='M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z' clipRule='evenodd' />
          </svg>
          All ({getFilterCount('all')})
        </button>
        <button
          onClick={() => setFilter('pending')}
          className={`px-4 py-2 rounded-lg font-semibold flex items-center gap-2 ${
            filter === 'pending'
              ? 'bg-yellow-500 text-white shadow-lg'
              : 'bg-[#2c2c2c] text-gray-300 border border-gray-700'
          }`}
        >
          <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
            <path fillRule='evenodd' d='M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z' clipRule='evenodd' />
          </svg>
          Pending ({getFilterCount('pending')})
        </button>
        <button
          onClick={() => setFilter('accepted')}
          className={`px-4 py-2 rounded-lg font-semibold flex items-center gap-2 ${
            filter === 'accepted'
              ? 'bg-green-500 text-white shadow-lg'
              : 'bg-[#2c2c2c] text-gray-300 border border-gray-700'
          }`}
        >
          <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
            <path fillRule='evenodd' d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z' clipRule='evenodd' />
          </svg>
          Accepted ({getFilterCount('accepted')})
        </button>
        <button
          onClick={() => setFilter('failed')}
          className={`px-4 py-2 rounded-lg font-semibold flex items-center gap-2 ${
            filter === 'failed'
              ? 'bg-red-500 text-white shadow-lg'
              : 'bg-[#2c2c2c] text-gray-300 border border-gray-700'
          }`}
        >
          <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
            <path fillRule='evenodd' d='M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z' clipRule='evenodd' />
          </svg>
          Failed ({getFilterCount('failed')})
        </button>
      </div>

      {message.text && (
        <div className={`p-4 rounded-lg flex items-center gap-3 mb-5 ${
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
          <svg className='h-12 w-12 text-purple-500 mb-4' fill='none' viewBox='0 0 24 24'>
            <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'></circle>
            <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'></path>
          </svg>
          <p className='text-white font-semibold'>Loading documents...</p>
        </div>
      )}

      {!loading && filteredDocuments.length === 0 && (
        <div className='flex flex-col items-center justify-center py-16 text-gray-400'>
          <svg className='w-20 h-20 mb-4 opacity-50' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' />
          </svg>
          <p className='text-lg font-semibold mb-1'>No documents found</p>
          <p className='text-sm'>
            {filter === 'all'
              ? 'Admin has not uploaded any documents yet'
              : `No ${filter} documents`
            }
          </p>
        </div>
      )}

      {!loading && filteredDocuments.length > 0 && (
        <div className='grid grid-cols-1 gap-4'>
          {filteredDocuments.map((doc, index) => (
            <div
              key={doc._id}
              className='bg-[#2c2c2c] border-2 border-gray-700 rounded-xl p-5'
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className='flex items-start gap-4'>
                {getFileIcon(doc.mimeType)}

                <div className='flex-1 min-w-0'>
                  <div className='flex items-start justify-between mb-2'>
                    <h3 className='text-white font-bold text-lg truncate flex-1'>
                      {doc.originalName}
                    </h3>
                    {getStatusBadge(doc.status)}
                  </div>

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
                      Uploaded by {doc.uploadedBy}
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
                      className='px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-semibold flex items-center gap-2 shadow-md'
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
                      className='px-4 py-2 bg-emerald-500 text-white rounded-lg text-sm font-semibold flex items-center gap-2 shadow-md'
                    >
                      <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4' />
                      </svg>
                      Download
                    </a>
                    {doc.status !== 'accepted' && (
                      <button
                        onClick={() => handleStatusUpdate(doc._id, 'accepted')}
                        disabled={updatingId === doc._id}
                        className={`px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 shadow-md ${
                          updatingId === doc._id
                            ? 'bg-gray-600 cursor-not-allowed'
                            : 'bg-green-500 text-white'
                        }`}
                      >
                        <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' />
                        </svg>
                        Accept
                      </button>
                    )}
                    {doc.status !== 'failed' && (
                      <button
                        onClick={() => handleStatusUpdate(doc._id, 'failed')}
                        disabled={updatingId === doc._id}
                        className={`px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 shadow-md ${
                          updatingId === doc._id
                            ? 'bg-gray-600 cursor-not-allowed'
                            : 'bg-red-500 text-white'
                        }`}
                      >
                        <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
                        </svg>
                        Mark Failed
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EmployeeDocuments;
