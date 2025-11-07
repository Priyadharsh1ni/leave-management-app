import { data } from 'react-router-dom';
import {service} from './service';

const signup = (data) => {
    return (dispatch) => {
        service.signup(data).then((res) => {
            dispatch({type : 'SIGNUP', payload : res})
        }).catch((err) => {
            console.log("🚀 ~ signup ~ err:", err)
            dispatch({type : 'SIGNUP_ERROR', payload : err})
        })
    }
}

const login = (data) => {
    return(dispatch) => {
        service.login(data).then((res) => {
            dispatch({type : 'LOGIN', payload : res})
        }).catch((err) => {
            console.log("🚀 ~ signup ~ err:", err)
            dispatch({type : 'SIGNUP_ERROR', payload : err})
        })
    }
}

const getAllLeaveRequests = (page = 1, limit = 10) => {
    return (dispatch) => {
        dispatch({type: 'FETCH_LEAVES_REQUEST'})
        service.getAllLeaveRequests(page, limit)
            .then((res) => {
                dispatch({
                    type: 'FETCH_LEAVES_SUCCESS', 
                    payload: res.data,
                    pagination: res.pagination
                })
            })
            .catch((err) => {
               console.log("🚀 ~ getAllLeaveRequests ~ err:", err)
               dispatch({type: 'FETCH_LEAVES_FAILURE', payload: err.message})
            })
    }
}

const getMyLeaveRequests = () => {
    return (dispatch) => {
        dispatch({type: 'FETCH_MY_LEAVES_REQUEST'})
        service.getMyLeaveRequests()
            .then((res) => {
                dispatch({
                    type: 'FETCH_MY_LEAVES_SUCCESS', 
                    payload: res.data,
                    pagination: res.pagination
                })
            })
            .catch((err) => {
                console.log("🚀 ~ getMyLeaveRequests ~ err:", err)
                dispatch({type: 'FETCH_MY_LEAVES_FAILURE', payload: err.message})
            })
    }
}

const getDashboardStats = () => {
    return (dispatch) => {
        service.getDashboardStats()
            .then((res) => {
                dispatch({type: 'FETCH_STATS_SUCCESS', payload: res.data})
            })
            .catch((err) => {
                console.log("🚀 ~ getDashboardStats ~ err:", err)
                
            })
    }
}

const createLeaveRequest = (data) => {
    return (dispatch) => {
        service.createLeaveRequest(data)
            .then((res) => {
                dispatch({type: 'CREATE_LEAVE_SUCCESS', payload: res})
            })
            .catch((err) => {
                console.log("🚀 ~ createLeaveRequest ~ err:", err)
                
            })
    }
}

const editLeaveRequest = (id, data) => {
    return (dispatch) => {
        service.editLeaveRequest(id, data)
            .then((res) => {
                dispatch({type: 'EDIT_LEAVE_SUCCESS', payload: res})
            })
            .catch((err) => {
            console.log("🚀 ~ editLeaveRequest ~ err:", err)
            })
    }
}

const cancelLeaveRequest = (id) => {
    return (dispatch) => {
        service.cancelLeaveRequest(id)
            .then((res) => {
                dispatch({type: 'CANCEL_LEAVE_SUCCESS', payload: res})
            })
            .catch((err) => {
                console.log("🚀 ~ cancelLeaveRequest ~ err:", err)
                
            })
    }
}

const updateLeaveStatus = (id, status) => {
    return (dispatch) => {
        service.updateLeaveStatus(id, status)
            .then((res) => {
                dispatch({type: 'UPDATE_LEAVE_STATUS_SUCCESS', payload: res})
            })
            .catch((err) => {
                console.log("🚀 ~ updateLeaveStatus ~ err:", err)
            })
    }
}

const filterLeaveRequests = (filters) => {
    return (dispatch) => {
        service.filterLeaveRequests(filters)
            .then((res) => {
                dispatch({type: 'FILTER_LEAVES_SUCCESS', payload: res.data})
            })
            .catch((err) => {
                console.log("🚀 ~ filterLeaveRequests ~ err:", err)
            })
    }
}

export const action = {
    signup,
    login,
    getAllLeaveRequests,
    getMyLeaveRequests,
    getDashboardStats,
    createLeaveRequest,
    editLeaveRequest,
    cancelLeaveRequest,
    updateLeaveStatus,
    filterLeaveRequests
}