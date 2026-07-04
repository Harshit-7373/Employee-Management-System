const User = require('../models/User');

// @desc    Create a new task
// @route   POST /api/tasks
// @access  Private (Admin only)
const createTask = async (req, res, next) => {
  try {
    const { employeeId, taskTitle, taskDescription, taskDate, category } = req.body;

    // Verify employee exists
    const employee = await User.findById(employeeId);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    }

    if (employee.role !== 'employee') {
      return res.status(400).json({
        success: false,
        message: 'Cannot assign tasks to admin users'
      });
    }

    // Create task object
    const newTask = {
      taskTitle,
      taskDescription,
      taskDate,
      category,
      newTask: true,
      active: false,
      completed: false,
      failed: false
    };

    // Add task to employee
    employee.tasks.push(newTask);
    await employee.save();

    // Get the newly added task (last item in array)
    const addedTask = employee.tasks[employee.tasks.length - 1];

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: addedTask
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Accept a task
// @route   PUT /api/tasks/:taskId/accept
// @access  Private (Employee only - own tasks)
const acceptTask = async (req, res, next) => {
  try {
    const { taskId } = req.params;

    // Find user with the task
    const user = await User.findOne({
      _id: req.user.userId,
      'tasks._id': taskId
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Task not found or does not belong to you'
      });
    }

    // Find the specific task
    const task = user.tasks.id(taskId);

    if (!task.newTask) {
      return res.status(400).json({
        success: false,
        message: 'Task has already been accepted or is in a different state'
      });
    }

    // Update task status
    task.newTask = false;
    task.active = true;

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Task accepted successfully',
      data: task
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Complete a task
// @route   PUT /api/tasks/:taskId/complete
// @access  Private (Employee only - own tasks)
const completeTask = async (req, res, next) => {
  try {
    const { taskId } = req.params;

    // Find user with the task
    const user = await User.findOne({
      _id: req.user.userId,
      'tasks._id': taskId
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Task not found or does not belong to you'
      });
    }

    // Find the specific task
    const task = user.tasks.id(taskId);

    if (!task.active) {
      return res.status(400).json({
        success: false,
        message: 'Only active tasks can be marked as completed'
      });
    }

    // Update task status
    task.active = false;
    task.completed = true;

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Task completed successfully',
      data: task
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Fail a task
// @route   PUT /api/tasks/:taskId/fail
// @access  Private (Employee only - own tasks)
const failTask = async (req, res, next) => {
  try {
    const { taskId } = req.params;

    // Find user with the task
    const user = await User.findOne({
      _id: req.user.userId,
      'tasks._id': taskId
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Task not found or does not belong to you'
      });
    }

    // Find the specific task
    const task = user.tasks.id(taskId);

    if (!task.active) {
      return res.status(400).json({
        success: false,
        message: 'Only active tasks can be marked as failed'
      });
    }

    // Update task status
    task.active = false;
    task.failed = true;

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Task marked as failed',
      data: task
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTask,
  acceptTask,
  completeTask,
  failTask
};
