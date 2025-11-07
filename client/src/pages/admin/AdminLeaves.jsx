import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { action } from '../../redux/action'
import Snackbar from '../../Component/Snackbar'

function AdminLeaves() {
    const dispatch = useDispatch()
    const { leaves, loading, error, message, pagination } = useSelector((state) => state)
    
    const [filter, setFilter] = useState('all')
    const [currentPage, setCurrentPage] = useState(1)
    const [limit] = useState(10)
    const [searchFilters, setSearchFilters] = useState({ 
        employee_name: '', 
        leave_type: '', 
        status: '' 
    })

    useEffect(() => {
        dispatch(action.getAllLeaveRequests(currentPage, limit))
    }, [currentPage])

    useEffect(() => {
        if (message) {
            alert(message)
            dispatch(action.getAllLeaveRequests(currentPage, limit))
        }
    }, [message])


    const handleFilter = () => {
        const filters = {}
        if (searchFilters.employee_name) filters.employee_name = searchFilters.employee_name
        if (searchFilters.leave_type) filters.leave_type = searchFilters.leave_type
        if (searchFilters.status) filters.status = searchFilters.status
        
        dispatch(action.filterLeaveRequests(filters))
    }

    const handleClearFilters = () => {
        setSearchFilters({ employee_name: '', leave_type: '', status: '' })
        dispatch(action.getAllLeaveRequests())
    }

    const handleStatusUpdate = (id, status) => {
        dispatch(action.updateLeaveStatus(id, status))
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
        {message && <Snackbar message={message}/>}
        <div className='min-h-screen bg-gray-50 p-8'>
            <div className='max-w-7xl mx-auto'>
                <h1 className='text-3xl font-bold mb-6'>Leave Request Management</h1>

                <div className='bg-white p-6 rounded-lg shadow-md mb-6'>
                    <h3 className='font-semibold mb-4 text-lg'>Filter Leave Requests</h3>
                    <div className='grid grid-cols-1 md:grid-cols-4 gap-4'>
                        <input
                            type='text'
                            placeholder='Search by Employee Name'
                            className='border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                            value={searchFilters.employee_name}
                            onChange={(e) => setSearchFilters({...searchFilters, employee_name: e.target.value})}
                        />
                        <select
                            className='border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                            value={searchFilters.leave_type}
                            onChange={(e) => setSearchFilters({...searchFilters, leave_type: e.target.value})}
                        >
                            <option value=''>All Leave Types</option>
                            <option value='vacation'>Vacation</option>
                            <option value='sick'>Sick</option>
                            <option value='personal'>Personal</option>
                            <option value='emergency'>Emergency</option>
                        </select>
                        <select
                            className='border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                            value={searchFilters.status}
                            onChange={(e) => setSearchFilters({...searchFilters, status: e.target.value})}
                        >
                            <option value=''>All Status</option>
                            <option value='pending'>Pending</option>
                            <option value='approved'>Approved</option>
                            <option value='rejected'>Rejected</option>
                        </select>
                        <div className='flex gap-2'>
                            <button 
                                onClick={handleFilter}
                                className='flex-1 bg-blue-500 text-white px-4 py-3 rounded-lg hover:bg-blue-600 font-medium'
                            >
                                Apply
                            </button>
                            <button 
                                onClick={handleClearFilters}
                                className='flex-1 bg-gray-500 text-white px-4 py-3 rounded-lg hover:bg-gray-600 font-medium'
                            >
                                Clear
                            </button>
                        </div>
                    </div>
                </div>

                <div className='mb-6 flex gap-4 flex-wrap'>
                    <button 
                        onClick={() => setFilter('all')}
                        className={`px-6 py-3 rounded-lg font-medium ${filter === 'all' ? 'bg-blue-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
                    >
                        All ({leaves.length})
                    </button>
                    <button 
                        onClick={() => setFilter('pending')}
                        className={`px-6 py-3 rounded-lg font-medium ${filter === 'pending' ? 'bg-yellow-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
                    >
                        Pending ({leaves.filter(r => r.status === 'pending').length})
                    </button>
                    <button 
                        onClick={() => setFilter('approved')}
                        className={`px-6 py-3 rounded-lg font-medium ${filter === 'approved' ? 'bg-green-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
                    >
                        Approved ({leaves.filter(r => r.status === 'approved').length})
                    </button>
                    <button 
                        onClick={() => setFilter('rejected')}
                        className={`px-6 py-3 rounded-lg font-medium ${filter === 'rejected' ? 'bg-red-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
                    >
                        Rejected ({leaves.filter(r => r.status === 'rejected').length})
                    </button>
                </div>

                {filteredRequests.length === 0 ? (
                    <div className='bg-white rounded-lg shadow-md p-12 text-center'>
                        <p className='text-gray-500 text-lg'>No leave requests found</p>
                    </div>
                ) : (
                    <div className='grid gap-4'>
                        {filteredRequests.map((request) => (
                            <div key={request.id} className='bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow'>
                                <div className='flex justify-between items-start mb-4'>
                                    <div>
                                        <h3 className='text-xl font-semibold'>{request.employee_name}</h3>
                                        <p className='text-gray-600'>{request.employee_email}</p>
                                        <p className='text-sm text-gray-500 mt-1'>
                                            Request ID: #{request.id} • Applied on {new Date(request.created_at).toLocaleDateString()}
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
                                    <p className='mt-1 bg-gray-50 p-3 rounded'>{request.reason}</p>
                                </div>

                                {request.admin_comment && (
                                    <div className='mb-4 bg-blue-50 p-4 rounded-lg border border-blue-200'>
                                        <p className='text-sm text-blue-700 font-medium'>Admin Comment</p>
                                        <p className='mt-1 text-blue-900'>{request.admin_comment}</p>
                                    </div>
                                )}

                                {request.status === 'pending' && (
                                    <div className='flex w-1/4 gap-3 mt-4 pt-4 border-t'>
                                        <button 
                                            onClick={() => handleStatusUpdate(request.id, 'approved')}
                                            className='flex-1 bg-blue-500 w-[10px] text-white px-6 py-3 rounded-lg hover:bg-green-600 font-medium'
                                        >
                                             Approve
                                        </button>
                                        <button 
                                            onClick={() => handleStatusUpdate(request.id, 'rejected')}
                                            className='flex-1 bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600 font-medium'
                                        >
                                            Reject
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
        </>
    )
}

export default AdminLeaves
