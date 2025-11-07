import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { action } from '../redux/action';
import Snackbar from '../Component/Snackbar';

function Login() {
    const [userData, setUserData] = useState({ email: '', password: '', role: 0})
    const [isSignup, setIsSignup] = useState(false)
    const dispatch = useDispatch();
    const {user, token, message} = useSelector((state) => state);
    console.log(user)

    const handleSignup = async () => {
        try {
            dispatch(action.signup(userData))
        } catch (err) {
            console.log('Error during signup:', err);
        }
    }

    useEffect(() =>{
        if(user && token) {
            if(user.role === 1) {
                window.location.href = '/admin/dashboard'
            } else {
                window.location.href = '/employee/dashboard'
            }
        }
    },[token, user])

    const handleLogin = async () => {
        try {
            dispatch(action.login(userData))
        } catch (err) {
            console.log('Error during login:', err);
        }
    }

    return (
        <>
        {message && <Snackbar message={message}/>}
        <div className='flex items-center h-screen gap-4 flex-col justify-center w-full'>
            <h4>Welcome !</h4>
            <input
                type="email"
                placeholder='Email'
                className='border-2 p-2 m-2 w-64'
                onChange={(e) => setUserData({ ...userData, email: e.target.value })}
            />
            <input
                type="password"
                placeholder='Password'
                className='border-2 p-2 m-2 w-64'
                onChange={(e) => setUserData({ ...userData, password: e.target.value })}
            />
            {isSignup && (
                <select 
                    className='border-2 p-2 m-2 w-64' 
                    value={userData.role}
                    onChange={(e) => setUserData({ ...userData, role: parseInt(e.target.value) })}
                >
                    <option value={0}>Employee</option>
                    <option value={1}>Admin</option>
                </select>
            )}
            <button className='bg-blue-500 text-white p-2 m-2 w-64' onClick={isSignup ? handleSignup : handleLogin}>
                {isSignup ? 'Sign Up' : 'Login'}
            </button>
            <button className='text-blue-500 underline' onClick={() => setIsSignup(!isSignup)}>
                {isSignup ? 'Already have an account? Login' : "Don't have an account? Sign Up"}
            </button>
        </div>
        </>
    )
}

export default Login