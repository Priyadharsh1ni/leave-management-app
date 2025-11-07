import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { action } from '../../redux/action'
import { useNavigate } from 'react-router-dom'

function EmployeeDashboard() {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { leaves, loading } = useSelector((state) => state)
    const user = JSON.parse(localStorage.getItem('user') || '{}')

    useEffect(() => {
        dispatch(action.getMyLeaveRequests())
    }, [])

    const recentLeaves = leaves.slice(0, 5)

    const getStatusColor = (status) => {
        switch (status) {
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
                    <h1 className='text-3xl font-bold mb-2'>Welcome, {user.name}!</h1>
                </div>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-8'>
                    <div
                        onClick={() => navigate('/employee/apply-leave')}
                        className='bg-gradient-to-r bg-white rounded-lg shadow-md p-8 cursor-pointer hover:shadow-lg transition-shadow'
                    >
                        <h3 className='text-black text-2xl font-bold mb-2'>Apply for Leave</h3>
                        <p className='text-black-100'>Submit a new leave request</p>
                    </div>

                    <div
                        onClick={() => navigate('/employee/leaves')}
                        className='bg-gradient-to-r bg-white rounded-lg shadow-md p-8 cursor-pointer hover:shadow-lg transition-shadow'
                    >
                        <h3 className='text-black text-2xl font-bold mb-2'>View All Leaves</h3>
                        <p className='text-black-100'>Check status of your leave requests</p>
                    </div>
                </div>

                <div className='bg-white rounded-lg shadow-md p-6'>
                    <div className='flex justify-between items-center mb-4'>
                        <h2 className='text-xl font-bold'>Recent Leave Requests</h2>
                        <button
                            onClick={() => navigate('/employee/leaves')}
                            className='text-blue-500 hover:text-blue-700 font-medium'
                        >
                            View All 
                        </button>
                    </div>

                    {recentLeaves.length === 0 ? (
                        <div className='text-center py-8'>
                            <p className='text-gray-500 mb-4'>No leave requests yet</p>
                            <button
                                onClick={() => navigate('/employee/apply-leave')}
                                className='bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600'
                            >
                                Apply for Leave
                            </button>
                        </div>
                    ) : (
                        <div className='space-y-4'>
                            {recentLeaves.map((leave) => (
                                <div key={leave.id} className='border rounded-lg p-4 hover:bg-gray-50'>
                                    <div className='flex justify-between items-start'>
                                        <div className='flex-1'>
                                            <div className='flex items-center gap-3 mb-2'>
                                                <h3 className='font-semibold capitalize'>{leave.leave_type}</h3>
                                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(leave.status)}`}>
                                                    {leave.status.toUpperCase()}
                                                </span>
                                            </div>
                                            <p className='text-sm text-gray-600 mb-1'>
                                                {new Date(leave.start_date).toLocaleDateString()} - {new Date(leave.end_date).toLocaleDateString()}
                                            </p>
                                            <p className='text-sm text-gray-500'>{leave.reason}</p>
                                        </div>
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

export default EmployeeDashboard
