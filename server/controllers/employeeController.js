const User = require('../models/User');

// @desc    Get all employees
// @route   GET /api/employees
// @access  Private (Admin only)
const getAllEmployees = async (req, res, next) => {
  try {
    const employees = await User.find({ role: 'employee' })
      .select('-password')
      .sort({ firstName: 1 });

    const employeesWithCounts = employees.map(emp => ({
      id: emp._id,
      firstName: emp.firstName,
      email: emp.email,
      role: emp.role,
      tasks: emp.tasks,
      taskCounts: emp.taskCounts,
      createdAt: emp.createdAt
    }));

    res.status(200).json({
      success: true,
      count: employeesWithCounts.length,
      data: employeesWithCounts
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single employee by ID
// @route   GET /api/employees/:id
// @access  Private (Admin or own data)
const getEmployeeById = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Check if user is trying to access their own data or is an admin
    // Convert both to strings for comparison
    if (req.user.role !== 'admin' && req.user.userId.toString() !== id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this employee data'
      });
    }

    const employee = await User.findById(id).select('-password');

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    }

    const employeeData = {
      id: employee._id,
      firstName: employee.firstName,
      email: employee.email,
      role: employee.role,
      tasks: employee.tasks,
      taskCounts: employee.taskCounts,
      createdAt: employee.createdAt
    };

    res.status(200).json({
      success: true,
      data: employeeData
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Upload document to employee
// @route   POST /api/employees/:id/upload
// @access  Private (Admin only)
const uploadDocument = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      });
    }

    const employee = await User.findById(id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    }

    const documentData = {
      filename: req.file.filename,
      originalName: req.file.originalname,
      mimeType: req.file.mimetype,
      size: req.file.size,
      uploadedAt: Date.now(),
      uploadedBy: req.user.firstName || 'Admin'
    };

    employee.documents.push(documentData);
    await employee.save();

    res.status(200).json({
      success: true,
      message: 'Document uploaded successfully',
      data: documentData
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get employee documents
// @route   GET /api/employees/:id/documents
// @access  Private (Admin or own data)
const getEmployeeDocuments = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Convert both to strings for comparison
    if (req.user.role !== 'admin' && req.user.userId.toString() !== id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access these documents'
      });
    }

    const employee = await User.findById(id).select('documents firstName email');

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        employeeName: employee.firstName,
        employeeEmail: employee.email,
        documents: employee.documents
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete employee document
// @route   DELETE /api/employees/:id/documents/:documentId
// @access  Private (Admin only)
const deleteDocument = async (req, res, next) => {
  try {
    const { id, documentId } = req.params;
    const fs = require('fs');
    const path = require('path');

    const employee = await User.findById(id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    }

    const document = employee.documents.id(documentId);

    if (!document) {
      return res.status(404).json({
        success: false,
        message: 'Document not found'
      });
    }

    const filePath = path.join(__dirname, '../uploads', document.filename);

    // Delete file from filesystem
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    // Remove document from array
    employee.documents.pull(documentId);
    await employee.save();

    res.status(200).json({
      success: true,
      message: 'Document deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update document status (employee only)
// @route   PATCH /api/employees/documents/:documentId/status
// @access  Private (Employee only - for their own documents)
const updateDocumentStatus = async (req, res, next) => {
  try {
    const { documentId } = req.params;
    const { status } = req.body;

    if (!status || !['pending', 'accepted', 'failed'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status. Must be pending, accepted, or failed'
      });
    }

    const employee = await User.findById(req.user.userId);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    }

    const document = employee.documents.id(documentId);

    if (!document) {
      return res.status(404).json({
        success: false,
        message: 'Document not found'
      });
    }

    document.status = status;
    document.statusUpdatedAt = Date.now();
    await employee.save();

    res.status(200).json({
      success: true,
      message: `Document status updated to ${status}`,
      data: document
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllEmployees,
  getEmployeeById,
  uploadDocument,
  getEmployeeDocuments,
  deleteDocument,
  updateDocumentStatus
};
