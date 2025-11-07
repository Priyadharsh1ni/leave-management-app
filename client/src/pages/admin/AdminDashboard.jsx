import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { action } from '../../redux/action'
import { useNavigate } from 'react-router-dom'

function AdminDashboard() {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { leaves, stats, loading } = useSelector((state) => state)

    useEffect(() => {
        dispatch(action.getAllLeaveRequests())
        dispatch(action.getDashboardStats())
    }, [])

    const recentLeaves = leaves.slice(0, 5)

    const getStatusColor = (status) => {
        switch(status) {
            case 'pending': return 'bg-yellow-100 text-yellow-800'
            case 'approved': return 'bg-green-100 text-green-800'
            case 'rejected': return 'bg-red-100 text-red-800'
            default: return 'bg-gray-100 text-gray-800'
        }
    }

    if (loading) {
        return <div className='flex items-center justify-center h-screen'>Loading...</div>
    }

    return (
        <div className='min-h-screen bg-gray-50 p-8'>
            <div className='max-w-7xl mx-auto'>
                <div className='mb-8'>
                    <h1 className='text-3xl font-bold mb-2'>Admin Dashboard</h1>
                    <p className='text-gray-600'>Manage employee leave requests and view statistics</p>
                </div>

                {stats && (
                    <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mb-8'>
                        <div className='bg-white rounded-lg shadow-md p-6'>
                            <div className='flex items-center justify-between'>
                                <div>
                                    <p className='text-sm text-gray-600'>Total Employees</p>
                                    <p className='text-3xl font-bold text-black-600'>{stats.totalEmployees}</p>
                                </div>
                            </div>
                        </div>

                        <div className='bg-white rounded-lg shadow-md p-6'>
                            <div className='flex items-center justify-between'>
                                <div>
                                    <p className='text-sm text-gray-600'>Total Requests</p>
                                    <p className='text-3xl font-bold text-black-600'>{stats.totalLeaveRequests}</p>
                                </div>
                            </div>
                        </div>

                        <div className='bg-white rounded-lg shadow-md p-6'>
                            <div className='flex items-center justify-between'>
                                <div>
                                    <p className='text-sm text-gray-600'>Pending</p>
                                    <p className='text-3xl font-bold text-black-600'>{stats.pending}</p>
                                </div>
                            </div>
                        </div>

                        <div className='bg-white rounded-lg shadow-md p-6'>
                            <div className='flex items-center justify-between'>
                                <div>
                                    <p className='text-sm text-gray-600'>Approved</p>
                                    <p className='text-3xl font-bold text-black-600'>{stats.approved}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-8'>
                    <div 
                        onClick={() => navigate('/admin/leaves')}
                        className='bg-gradient-to-r from-white-500 to-blue-600 rounded-lg shadow-md p-8 cursor-pointer hover:shadow-lg transition-shadow'
                    >
                        <h3 className='text-black text-2xl font-bold mb-2'>Manage Leave Requests</h3>
                        <p className='text-black-100'>View and approve/reject employee leave requests</p>
                    </div>

                    <div 
                        onClick={() => navigate('/admin/leaves')}
                        className='bg-gradient-to-r bg-white rounded-lg shadow-md p-8 cursor-pointer hover:shadow-lg transition-shadow'
                    >
                        <h3 className='text-black text-2xl font-bold mb-2'>Pending Approvals</h3>
                        <p className='text-black-100'>{stats?.pending || 0} requests waiting for your review</p>
                    </div>
                </div>

                <div className='bg-white rounded-lg shadow-md p-6'>
                    <div className='flex justify-between items-center mb-4'>
                        <h2 className='text-xl font-bold'>Recent Leave Requests</h2>
                        <button 
                            onClick={() => navigate('/admin/leaves')}
                            className='text-blue-500 hover:text-blue-700 font-medium'
                        >
                            View All 
                        </button>
                    </div>

                    {recentLeaves.length === 0 ? (
                        <div className='text-center py-8'>
                            <p className='text-gray-500'>No leave requests yet</p>
                        </div>
                    ) : (
                        <div className='space-y-4'>
                            {recentLeaves.map((leave) => (
                                <div key={leave.id} className='border rounded-lg p-4 hover:bg-gray-50'>
                                    <div className='flex justify-between items-start'>
                                        <div className='flex-1'>
                                            <div className='flex items-center gap-3 mb-2'>
                                                <h3 className='font-semibold'>{leave.employee_name}</h3>
                                                <span className='text-sm text-gray-500'>{leave.employee_email}</span>
                                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(leave.status)}`}>
                                                    {leave.status.toUpperCase()}
                                                </span>
                                            </div>
                                            <p className='text-sm text-gray-600 mb-1'>
                                                <span className='font-medium capitalize'>{leave.leave_type}</span> • {new Date(leave.start_date).toLocaleDateString()} - {new Date(leave.end_date).toLocaleDateString()}
                                            </p>
                                            <p className='text-sm text-gray-500'>{leave.reason}</p>
                                        </div>
                                        {leave.status === 'pending' && (
                                            <button 
                                                onClick={() => navigate('/admin/leaves')}
                                                className='ml-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 text-sm font-medium'
                                            >
                                                Review
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default AdminDashboard
