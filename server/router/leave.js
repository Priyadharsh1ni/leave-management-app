const express = require('express');
const router = express.Router()
const leaveController = require('../controller/leaveController');
const authMiddleware = require('../middlewere/auth');

router.get('/all', authMiddleware, leaveController.getAllLeaveRequests)
router.get('/stats', authMiddleware, leaveController.getDashboardStats)
router.get('/filter', authMiddleware, leaveController.filterLeaveRequests)
router.post('/filter', authMiddleware, leaveController.filterLeaveRequests)
router.get('/status/:status', authMiddleware, leaveController.getLeaveRequestsByStatus)
router.put('/:id/status', authMiddleware, leaveController.updateLeaveStatus)

router.get('/my-requests', authMiddleware, leaveController.getMyLeaveRequests)
router.post('/create', authMiddleware, leaveController.createLeaveRequest)
router.put('/:id/edit', authMiddleware, leaveController.editLeaveRequest)
router.put('/:id/cancel', authMiddleware, leaveController.cancelLeaveRequest)

module.exports = router;
