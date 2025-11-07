const db = require('../db/config')

const leaveController = {
    getAllLeaveRequests: async(req, res) => {
        try {
            const leaveRequests = await db('leave_requests')
                .join('users', 'leave_requests.user_id', '=', 'users.id')
                .select(
                    'leave_requests.*',
                    'users.name as employee_name',
                    'users.email as employee_email'
                )
                .orderBy('leave_requests.created_at', 'desc')
            
            res.status(200).json({
                success: true,
                data: leaveRequests
            })
        } catch(err) {
            console.log("🚀 ~ getAllLeaveRequests error:", err)
            res.status(500).json({message: 'Server error fetching leave requests'})
        }
    },

    getLeaveRequestsByStatus: async(req, res) => {
        try {
            const { status } = req.params
            
            const leaveRequests = await db('leave_requests')
                .join('users', 'leave_requests.user_id', '=', 'users.id')
                .where('leave_requests.status', status)
                .select(
                    'leave_requests.*',
                    'users.name as employee_name',
                    'users.email as employee_email'
                )
                .orderBy('leave_requests.created_at', 'desc')
            
            res.status(200).json({
                success: true,
                data: leaveRequests
            })
        } catch(err) {
            console.log("🚀 ~ getLeaveRequestsByStatus error:", err)
            res.status(500).json({message: 'Server error fetching leave requests'})
        }
    },

    createLeaveRequest: async(req, res) => {
        try {
            const { start_date, end_date, reason, leave_type } = req.body
            const user_id = req.user.id
            
            if(!start_date || !end_date || !reason || !leave_type) {
                return res.status(400).json({message: 'All fields are required'})
            }

            const [leaveId] = await db('leave_requests').insert({
                user_id,
                start_date,
                end_date,
                reason,
                leave_type,
                status: 'pending',
                created_at: new Date(),
                updated_at: new Date()
            })

            res.status(201).json({
                success: true,
                message: 'Leave request submitted successfully',
                data: { id: leaveId }
            })
        } catch(err) {
            console.log("🚀 ~ createLeaveRequest error:", err)
            res.status(500).json({message: 'Server error creating leave request'})
        }
    },

    updateLeaveStatus: async(req, res) => {
        try {
            const { id } = req.params
            const { status } = req.body
            
            await db('leave_requests')
                .where({ id })
                .update({
                    status,
                    updated_at: new Date()
                })

            res.status(200).json({
                success: true,
                message: `Leave request ${status} successfully`
            })
            console.log("dfdafdfdsfsf")
        } catch(err) {
            console.log("🚀 ~ updateLeaveStatus error:", err)
            res.status(500).json({message: 'Server error updating leave request'})
        }
    },

    getMyLeaveRequests: async(req, res) => {
        try {
            const user_id = req.user.id
            const leaveRequests = await db('leave_requests')
                .where({ user_id })
                .whereNot({ status: 'cancelled' , deleted : 1})
                .orderBy('created_at', 'desc')
            
            res.status(200).json({
                success: true,
                data: leaveRequests
            })
        } catch(err) {
            console.log("🚀 ~ getMyLeaveRequests error:", err)
            res.status(500).json({message: 'Server error fetching your leave requests'})
        }
    },

    editLeaveRequest: async(req, res) => {
        try {
            const { id } = req.params
            const { start_date, end_date, reason, leave_type } = req.body
            const user_id = req.user.id

            const leaveRequest = await db('leave_requests')
                .where({ id, user_id })
                .first()

            const updateData = { updated_at: new Date() }
            if (start_date) updateData.start_date = start_date
            if (end_date) updateData.end_date = end_date
            if (reason) updateData.reason = reason
            if (leave_type) updateData.leave_type = leave_type

            await db('leave_requests').where({ id }).update(updateData)

            res.status(200).json({
                success: true,
                message: 'Leave request updated successfully'
            })
        } catch(err) {
            console.log("🚀 ~ editLeaveRequest error:", err)
            res.status(500).json({ message: 'Server error updating leave request' })
        }
    },

    cancelLeaveRequest: async(req, res) => {
        try {
            const { id } = req.params
            const user_id = req.user.id

            const leaveRequest = await db('leave_requests')
                .where({ id, user_id })
                .first()


            await db('leave_requests')
                .where({ id })
                .update({
                    deleted : 1,
                    updated_at: new Date()
                })

            res.status(200).json({
                success: true,
                message: 'Leave request cancelled successfully'
            })
        } catch(err) {
            console.log("🚀 ~ cancelLeaveRequest error:", err)
            res.status(500).json({ message: 'Server error cancelling leave request' })
        }
    },

    getDashboardStats: async(req, res) => {
        try {
            const totalEmployees = await db('users').count('id as count').first()

            const totalLeaveRequests = await db('leave_requests').count('id as count').first()

            const statusCounts = await db('leave_requests')
                .select('status')
                .count('id as count')
                .groupBy('status')

            const stats = {
                totalEmployees: totalEmployees.count,
                totalLeaveRequests: totalLeaveRequests.count,
                pending: 0,
                approved: 0,
                rejected: 0,
                cancelled: 0
            }

            statusCounts.forEach(item => {
                stats[item.status] = item.count
            })

            res.status(200).json({
                success: true,
                data: stats
            })
        } catch(err) {
            console.log("🚀 ~ getDashboardStats error:", err)
            res.status(500).json({ message: 'Server error fetching dashboard stats' })
        }
    },

    filterLeaveRequests: async(req, res) => {
        try {
            const { employee_name, leave_type, status } = req.query

            let query = db('leave_requests')
                .join('users', 'leave_requests.user_id', '=', 'users.id')
                .select(
                    'leave_requests.*',
                    'users.name as employee_name',
                    'users.email as employee_email'
                )

            if (employee_name) {
                query = query.where('users.name', 'like', `%${employee_name}%`)
            }

            if (leave_type) {
                query = query.where('leave_requests.leave_type', leave_type)
            }

            if (status) {
                query = query.where('leave_requests.status', status)
            }

            const leaveRequests = await query.orderBy('leave_requests.created_at', 'desc')

            res.status(200).json({
                success: true,
                data: leaveRequests
            })
        } catch(err) {
            console.log("🚀 ~ filterLeaveRequests error:", err)
            res.status(500).json({ message: 'Server error filtering leave requests' })
        }
    }
}

module.exports = leaveController
