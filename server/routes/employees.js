const express = require('express');
const router = express.Router();
const { getAllEmployees, getEmployeeById, uploadDocument, getEmployeeDocuments, deleteDocument, updateDocumentStatus } = require('../controllers/employeeController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Get all employees (admin only)
router.get('/', protect, authorize('admin'), getAllEmployees);

// Get single employee (admin or own data)
router.get('/:id', protect, getEmployeeById);

// Upload document to employee (admin only)
router.post('/:id/upload', protect, authorize('admin'), upload.single('document'), uploadDocument);

// Get employee documents (admin or own data)
router.get('/:id/documents', protect, getEmployeeDocuments);

// Delete employee document (admin only)
router.delete('/:id/documents/:documentId', protect, authorize('admin'), deleteDocument);

// Update document status (employee only - for their own documents)
router.patch('/documents/:documentId/status', protect, authorize('employee'), updateDocumentStatus);

module.exports = router;
