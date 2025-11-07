const url = 'http://localhost:5000/api/';

const token = localStorage.getItem('token');

async function signup(data) {
    try{
    const res = await fetch(url + 'auth/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    })
    const result = await res.json();

    if (!res.ok) {
        const err = new Error(result.message);
        err.body = result;
        throw err;
    }

    if (result.token) {
        localStorage.setItem('token', result.token)
        localStorage.setItem('user', JSON.stringify(result.user))
    }

    return result;
}catch(err){
    console.log("🚀 ~ signup ~ err:", err)
    throw err
}
}

async function login(data) {
    try{
    const res = await fetch(url + 'auth/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    })
    const result = await res.json();

    if(!result){
         const err = new Error(result.message);
         throw err
    }
    localStorage.setItem('token', result.token)
    localStorage.setItem('user', JSON.stringify(result.user))
    return result;
}catch(err){
    throw err
}
}


async function getAllLeaveRequests() {
    const res = await fetch(url + 'leave/all', {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
    })
    const result = await res.json();
    return result;
}

async function getDashboardStats() {
    const res = await fetch(url + 'leave/stats', {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
    })
    const result = await res.json();
    return result;
}

async function filterLeaveRequests(filters) {
    const queryParams = new URLSearchParams(filters).toString();
    const res = await fetch(url + `leave/filter?${queryParams}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
    })
    const result = await res.json();
    return result;
}

async function updateLeaveStatus(id, status) {
    const res = await fetch(url + `leave/${id}/status`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status })
    })
    const result = await res.json();
    return result;
}


async function getMyLeaveRequests(data) {
    const res = await fetch(url + 'leave/my-requests', {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
    })
    const result = await res.json();
    return result;
}

async function createLeaveRequest(data) {
    const res = await fetch(url + 'leave/create', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
    })
    const result = await res.json();
    return result;
}

async function editLeaveRequest(id, data) {
    const res = await fetch(url + `leave/${id}/edit`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
    })
    const result = await res.json();
    return result;
}

async function cancelLeaveRequest(id) {
    const res = await fetch(url + `leave/${id}/cancel`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
    })
    const result = await res.json();
    return result;
}

export const service = {
    signup,
    login,
    getAllLeaveRequests,
    getDashboardStats,
    filterLeaveRequests,
    updateLeaveStatus,
    getMyLeaveRequests,
    createLeaveRequest,
    editLeaveRequest,
    cancelLeaveRequest
}