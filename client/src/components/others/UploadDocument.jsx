import React, { useState } from 'react';
import { uploadEmployeeDocument } from '../../utils/api';

const UploadDocument = ({ employees, onUploadSuccess }) => {
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [isDragging, setIsDragging] = useState(false);

  const validateFile = (file) => {
    const allowedTypes = [
      'application/pdf',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    ];

    const allowedExtensions = ['.pdf', '.xls', '.xlsx'];
    const fileExtension = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));

    if (!allowedTypes.includes(file.type) && !allowedExtensions.includes(fileExtension)) {
      setMessage({ type: 'error', text: 'Only PDF and Excel files are allowed' });
      return false;
    }

    if (file.size > 10 * 1024 * 1024) {
      setMessage({ type: 'error', text: 'File size must be less than 10MB' });
      return false;
    }

    return true;
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      if (validateFile(file)) {
        setSelectedFile(file);
        setMessage({ type: '', text: '' });
      } else {
        setSelectedFile(null);
        e.target.value = '';
      }
    }
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file) {
      if (validateFile(file)) {
        setSelectedFile(file);
        setMessage({ type: '', text: '' });
      } else {
        setSelectedFile(null);
      }
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!selectedEmployee) {
      setMessage({ type: 'error', text: 'Please select an employee' });
      return;
    }

    if (!selectedFile) {
      setMessage({ type: 'error', text: 'Please select a file' });
      return;
    }

    setUploading(true);
    setMessage({ type: '', text: '' });

    try {
      const response = await uploadEmployeeDocument(selectedEmployee, selectedFile);

      setMessage({ type: 'success', text: 'Document uploaded successfully!' });
      setSelectedEmployee('');
      setSelectedFile(null);

      const fileInput = document.getElementById('documentFile');
      if (fileInput) fileInput.value = '';

      if (onUploadSuccess) {
        onUploadSuccess();
      }

      setTimeout(() => setMessage({ type: '', text: '' }), 5000);
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to upload document';
      setMessage({ type: 'error', text: errorMessage });
    } finally {
      setUploading(false);
    }
  };

  const getFileIcon = () => {
    if (!selectedFile) return '📎';
    const ext = selectedFile.name.toLowerCase().substring(selectedFile.name.lastIndexOf('.'));
    if (ext === '.pdf') return '📄';
    return '📊';
  };

  return (
    <div className='bg-gradient-to-br from-[#1c1c1c] to-[#252525] p-6 rounded-xl mt-5 shadow-2xl border border-gray-800'>
      <div className='flex items-center gap-3 mb-6'>
        <div className='bg-emerald-500 p-3 rounded-lg'>
          <svg className='w-6 h-6 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12' />
          </svg>
        </div>
        <div>
          <h2 className='text-2xl font-bold text-white'>Upload Document</h2>
          <p className='text-sm text-gray-400'>Upload PDF or Excel files to employee records</p>
        </div>
      </div>

      <form onSubmit={handleUpload} className='space-y-5'>
        <div className='space-y-2'>
          <label className='text-sm font-semibold text-gray-300 flex items-center gap-2'>
            <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
              <path d='M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z' />
            </svg>
            Select Employee
          </label>
          <select
            value={selectedEmployee}
            onChange={(e) => setSelectedEmployee(e.target.value)}
            className='w-full px-4 py-3 rounded-lg bg-[#2c2c2c] text-white border-2 border-gray-700 focus:outline-none focus:border-emerald-500  '
          >
            <option value=''>Choose an employee...</option>
            {employees && employees.map((employee) => (
              <option key={employee.id} value={employee.id}>
                {employee.firstName} ({employee.email})
              </option>
            ))}
          </select>
        </div>

        <div className='space-y-2'>
          <label className='text-sm font-semibold text-gray-300 flex items-center gap-2'>
            <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
              <path fillRule='evenodd' d='M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z' clipRule='evenodd' />
            </svg>
            Document File
          </label>

          <div
            onDragEnter={handleDragEnter}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`relative border-2 border-dashed rounded-lg p-8  ${
              isDragging
                ? 'border-emerald-500 bg-emerald-500/10'
                : 'border-gray-700  bg-[#2c2c2c]'
            }`}
          >
            <input
              id='documentFile'
              type='file'
              accept='.pdf,.xls,.xlsx'
              onChange={handleFileChange}
              className='absolute inset-0 w-full h-full opacity-0 cursor-pointer'
            />

            <div className='text-center'>
              <div className='text-5xl mb-3'>{getFileIcon()}</div>
              {!selectedFile ? (
                <>
                  <p className='text-white font-semibold mb-1'>
                    {isDragging ? 'Drop file here' : 'Drag & drop file here'}
                  </p>
                  <p className='text-sm text-gray-400 mb-2'>or click to browse</p>
                  <p className='text-xs text-gray-500'>PDF or Excel files (max 10MB)</p>
                </>
              ) : (
                <div className='bg-emerald-500/20 border border-emerald-500 rounded-lg p-4 inline-block'>
                  <p className='text-emerald-400 font-semibold'>{selectedFile.name}</p>
                  <p className='text-xs text-emerald-300 mt-1'>
                    {(selectedFile.size / 1024).toFixed(2)} KB
                  </p>
                  <button
                    type='button'
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectedFile(null);
                      const fileInput = document.getElementById('documentFile');
                      if (fileInput) fileInput.value = '';
                    }}
                    className='mt-2 text-xs text-red-400  underline'
                  >
                    Remove file
                  </button>
                </div>
              )}
            </div>
          </div>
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

        <button
          type='submit'
          disabled={uploading}
          className={`w-full py-4 px-6 rounded-lg font-bold text-white  flex items-center justify-center gap-2 ${
            uploading
              ? 'bg-gray-600 cursor-not-allowed'
              : 'bg-gradient-to-r from-emerald-500 to-emerald-600 shadow-lg'
          }`}
        >
          {uploading ? (
            <>
              <svg className=' h-5 w-5' fill='none' viewBox='0 0 24 24'>
                <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'></circle>
                <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'></path>
              </svg>
              Uploading...
            </>
          ) : (
            <>
              <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12' />
              </svg>
              Upload Document
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default UploadDocument;
