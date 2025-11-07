import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { action } from '../../redux/action'
import { useNavigate } from 'react-router-dom'

function ApplyLeave() {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { loading, message, error } = useSelector((state) => state)

    const [formData, setFormData] = useState({
        leave_type: 'vacation',
        start_date: '',
        end_date: '',
        reason: ''
    })

    useEffect(() => {
        if (message) {
            navigate('/employee/leaves')
        }
    }, [message, navigate])

    useEffect(() => {
        if (error) {
            alert('Error: ' + error)
        }
    }, [error])

    const handleSubmit = (e) => {
        e.preventDefault()
        dispatch(action.createLeaveRequest(formData))
    }

    const handleCancel = () => {
        navigate('/employee/leaves')
    }

    return (
        <>
        <div className='min-h-screen bg-gray-50 p-8'>
            <div className='max-w-2xl mx-auto'>
                <div className='bg-white rounded-lg shadow-md p-8'>
                    <div className='flex justify-between items-center mb-6'>
                        <h1 className='text-3xl font-bold'>Apply for Leave</h1>
                        <button 
                            onClick={handleCancel}
                            className='text-gray-600 hover:text-gray-800'
                        >
                            Back to Leaves
                        </button>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className='mb-6'>
                            <label className='block text-sm font-medium mb-2 text-gray-700'>
                                Leave Type <span className='text-red-500'>*</span>
                            </label>
                            <select
                                className='w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                                value={formData.leave_type}
                                onChange={(e) => setFormData({...formData, leave_type: e.target.value})}
                                required
                            >
                                <option value='vacation'>Vacation</option>
                                <option value='sick'>Sick Leave</option>
                                <option value='personal'>Personal Leave</option>
                                <option value='emergency'>Emergency Leave</option>
                            </select>
                        </div>

                        <div className='grid grid-cols-2 gap-6 mb-6'>
                            <div>
                                <label className='block text-sm font-medium mb-2 text-gray-700'>
                                    From Date <span className='text-red-500'>*</span>
                                </label>
                                <input
                                    type='date'
                                    className='w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                                    value={formData.start_date}
                                    onChange={(e) => setFormData({...formData, start_date: e.target.value})}
                                    min={new Date().toISOString().split('T')[0]}
                                    required
                                />
                            </div>
                            <div>
                                <label className='block text-sm font-medium mb-2 text-gray-700'>
                                    To Date <span className='text-red-500'>*</span>
                                </label>
                                <input
                                    type='date'
                                    className='w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                                    value={formData.end_date}
                                    onChange={(e) => setFormData({...formData, end_date: e.target.value})}
                                    min={formData.start_date || new Date().toISOString().split('T')[0]}
                                    required
                                />
                            </div>
                        </div>

                        <div className='mb-6'>
                            <label className='block text-sm font-medium mb-2 text-gray-700'>
                                Reason <span className='text-red-500'>*</span>
                            </label>
                            <textarea
                                className='w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                                rows='5'
                                placeholder='Please provide a reason for your leave request...'
                                value={formData.reason}
                                onChange={(e) => setFormData({...formData, reason: e.target.value})}
                                required
                            />
                        </div>

                        <div className='flex gap-4'>
                            <button 
                                type='submit'
                                disabled={loading}
                                className='flex-1 bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 disabled:bg-gray-400 font-medium'
                            >
                                {loading ? 'Submitting...' : 'Submit Leave Request'}
                            </button>
                            <button 
                                type='button'
                                onClick={handleCancel}
                                className='flex-1 bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600 font-medium'
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
        </>
    )
}

export default ApplyLeave
