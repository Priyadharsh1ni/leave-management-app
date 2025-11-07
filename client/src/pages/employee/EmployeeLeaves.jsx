import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { action } from '../../redux/action'
import { useNavigate } from 'react-router-dom'
import Snackbar from '../../Component/Snackbar'

function EmployeeLeaves() {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { leaves, loading, error, message } = useSelector((state) => state)
    
    const [filter, setFilter] = useState('all')
    const [editingLeave, setEditingLeave] = useState(null)
    const [showEditModal, setShowEditModal] = useState(false)
    const [formData, setFormData] = useState({
        leave_type: 'vacation',
        start_date: '',
        end_date: '',
        reason: ''
    })

    useEffect(() => {
        dispatch(action.getMyLeaveRequests())
    }, [])

    useEffect(() => {
        if (message) {
            dispatch(action.getMyLeaveRequests())
        }
    }, [message])

    useEffect(() => {
        if (error) {
            alert('Error: ' + error)
        }
    }, [error])

    const handleEdit = (leave) => {
        setEditingLeave(leave)
        setFormData({
            leave_type: leave.leave_type,
            start_date: leave.start_date.split('T')[0],
            end_date: leave.end_date.split('T')[0],
            reason: leave.reason
        })
        setShowEditModal(true)
    }

    const handleEditSubmit = (e) => {
        e.preventDefault()
        dispatch(action.editLeaveRequest(editingLeave.id, formData))
        setShowEditModal(false)
        setEditingLeave(null)
    }

    const handleCancel = (id) => {
        if (!window.confirm('Are you sure you want to cancel this leave request?')) return
        dispatch(action.cancelLeaveRequest(id))
    }

    const filteredRequests = filter === 'all' 
        ? leaves 
        : leaves.filter(req => req.status === filter)

    const getStatusColor = (status) => {
        switch(status) {
            case 'pending': return 'bg-yellow-100 text-yellow-800'
            case 'approved': return 'bg-green-100 text-green-800'
            case 'rejected': return 'bg-red-100 text-red-800'
            case 'cancelled': return 'bg-gray-100 text-gray-800'
            default: return 'bg-gray-100 text-gray-800'
        }
    }

    if (loading) {
        return <div className='flex items-center justify-center h-screen'>Loading...</div>
    }

    return (
        <>
        {message && <Snackbar message={message} />}
        <div className='min-h-screen bg-gray-50 p-8'>
            <div className='max-w-7xl mx-auto'>
                <div className='flex justify-between items-center mb-6'>
                    <h1 className='text-3xl font-bold'>My Leave Requests</h1>
                    <button 
                        onClick={() => navigate('/employee/apply-leave')}
                        className='bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 font-medium'
                    >
                        + Apply for Leave
                    </button>
                </div>
                <div className='mb-6 flex gap-4'>
                    <button 
                        onClick={() => setFilter('all')}
                        className={`px-4 py-2 rounded-lg font-medium ${filter === 'all' ? 'bg-blue-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
                    >
                        All ({leaves.length})
                    </button>
                    <button 
                        onClick={() => setFilter('pending')}
                        className={`px-4 py-2 rounded-lg font-medium ${filter === 'pending' ? 'bg-yellow-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
                    >
                        Pending ({leaves.filter(r => r.status === 'pending').length})
                    </button>
                    <button 
                        onClick={() => setFilter('approved')}
                        className={`px-4 py-2 rounded-lg font-medium ${filter === 'approved' ? 'bg-green-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
                    >
                        Approved ({leaves.filter(r => r.status === 'approved').length})
                    </button>
                    <button 
                        onClick={() => setFilter('rejected')}
                        className={`px-4 py-2 rounded-lg font-medium ${filter === 'rejected' ? 'bg-red-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
                    >
                        Rejected ({leaves.filter(r => r.status === 'rejected').length})
                    </button>
                </div>

                {filteredRequests.length === 0 ? (
                    <div className='bg-white rounded-lg shadow-md p-12 text-center'>
                        <p className='text-gray-500 text-lg mb-4'>No leave requests found</p>
                        <button 
                            onClick={() => navigate('/employee/apply-leave')}
                            className='bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 font-medium'
                        >
                            Apply for Your First Leave
                        </button>
                    </div>
                ) : (
                    <div className='grid gap-4'>
                        {filteredRequests.map((request) => (
                            <div key={request.id} className='bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow'>
                                <div className='flex justify-between items-start mb-4'>
                                    <div>
                                        <h3 className='text-xl font-semibold'>Leave Request #{request.id}</h3>
                                        <p className='text-gray-500 text-sm'>
                                            Applied on {new Date(request.created_at).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(request.status)}`}>
                                        {request.status.toUpperCase()}
                                    </span>
                                </div>
                                
                                <div className='grid grid-cols-2 gap-4 mb-4'>
                                    <div>
                                        <p className='text-sm text-gray-500'>Leave Type</p>
                                        <p className='font-medium capitalize'>{request.leave_type}</p>
                                    </div>
                                    <div>
                                        <p className='text-sm text-gray-500'>Duration</p>
                                        <p className='font-medium'>
                                            {new Date(request.start_date).toLocaleDateString()} - {new Date(request.end_date).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>
                                
                                <div className='mb-4'>
                                    <p className='text-sm text-gray-500'>Reason</p>
                                    <p className='mt-1'>{request.reason}</p>
                                </div>

                                {request.admin_comment && (
                                    <div className='mb-4 bg-blue-50 p-4 rounded-lg border border-blue-200'>
                                        <p className='text-sm text-blue-700 font-medium'>Admin Comment</p>
                                        <p className='mt-1 text-blue-900'>{request.admin_comment}</p>
                                    </div>
                                )}

                                {request.status === 'pending' && (
                                    <div className='flex gap-3 mt-4'>
                                        <button 
                                            onClick={() => handleEdit(request)}
                                            className='bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 font-medium'
                                        >
                                            Edit
                                        </button>
                                        <button 
                                            onClick={() => handleCancel(request.id)}
                                            className='bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 font-medium'
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
                {showEditModal && (
                    <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
                        <div className='bg-white p-8 rounded-lg w-full max-w-md'>
                            <h2 className='text-2xl font-bold mb-4'>Edit Leave Request</h2>
                            <form onSubmit={handleEditSubmit}>
                                <div className='mb-4'>
                                    <label className='block text-sm font-medium mb-2'>Leave Type</label>
                                    <select
                                        className='w-full border p-2 rounded'
                                        value={formData.leave_type}
                                        onChange={(e) => setFormData({...formData, leave_type: e.target.value})}
                                        required
                                    >
                                        <option value='vacation'>Vacation</option>
                                        <option value='sick'>Sick</option>
                                        <option value='personal'>Personal</option>
                                        <option value='emergency'>Emergency</option>
                                    </select>
                                </div>
                                <div className='mb-4'>
                                    <label className='block text-sm font-medium mb-2'>From Date</label>
                                    <input
                                        type='date'
                                        className='w-full border p-2 rounded'
                                        value={formData.start_date}
                                        onChange={(e) => setFormData({...formData, start_date: e.target.value})}
                                        required
                                    />
                                </div>
                                <div className='mb-4'>
                                    <label className='block text-sm font-medium mb-2'>To Date</label>
                                    <input
                                        type='date'
                                        className='w-full border p-2 rounded'
                                        value={formData.end_date}
                                        onChange={(e) => setFormData({...formData, end_date: e.target.value})}
                                        required
                                    />
                                </div>
                                <div className='mb-4'>
                                    <label className='block text-sm font-medium mb-2'>Reason</label>
                                    <textarea
                                        className='w-full border p-2 rounded'
                                        rows='4'
                                        value={formData.reason}
                                        onChange={(e) => setFormData({...formData, reason: e.target.value})}
                                        required
                                    />
                                </div>
                                <div className='flex gap-3'>
                                    <button 
                                        type='submit'
                                        className='flex-1 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600'
                                    >
                                        Update
                                    </button>
                                    <button 
                                        type='button'
                                        onClick={() => {
                                            setShowEditModal(false)
                                            setEditingLeave(null)
                                        }}
                                        className='flex-1 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600'
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
        </>
    )
}

export default EmployeeLeaves
