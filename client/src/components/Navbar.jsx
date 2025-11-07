import React from 'react'
import { useNavigate } from 'react-router-dom'

function Navbar() {
    const navigate = useNavigate()
    const user = JSON.parse(localStorage.getItem('user') || '{}')
    const isAdmin = user.role === 1

    const handleLogout = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        navigate('/login')
    }

    return (
        <nav className='bg-white shadow-md'>
            <div className='max-w-7xl mx-auto px-8 py-4'>
                <div className='flex justify-between items-center'>
                    <div className='flex items-center gap-8'>
                        <h1 className='text-2xl font-bold text-blue-600'>Leave Management</h1>
                        
                        {isAdmin ? (
                            <div className='flex gap-4'>
                                <button 
                                    onClick={() => navigate('/admin/dashboard')}
                                    className='text-gray-700 hover:text-blue-600 font-medium'
                                >
                                    Dashboard
                                </button>
                                <button 
                                    onClick={() => navigate('/admin/leaves')}
                                    className='text-gray-700 hover:text-blue-600 font-medium'
                                >
                                    Manage Leaves
                                </button>
                            </div>
                        ) : (
                            <div className='flex gap-4'>
                                <button 
                                    onClick={() => navigate('/employee/dashboard')}
                                    className='text-gray-700 hover:text-blue-600 font-medium'
                                >
                                    Dashboard
                                </button>
                                <button 
                                    onClick={() => navigate('/employee/leaves')}
                                    className='text-gray-700 hover:text-blue-600 font-medium'
                                >
                                    My Leaves
                                </button>
                                <button 
                                    onClick={() => navigate('/employee/apply-leave')}
                                    className='text-gray-700 hover:text-blue-600 font-medium'
                                >
                                    Apply Leave
                                </button>
                            </div>
                        )}
                    </div>

                    <div className='flex items-center gap-4'>
                        <div className='text-right'>
                            <p className='font-medium'>{user.name}</p>
                            <p className='text-sm text-gray-500'>{isAdmin ? 'Admin' : 'Employee'}</p>
                        </div>
                        <button 
                            onClick={handleLogout}
                            className='bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 font-medium'
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
