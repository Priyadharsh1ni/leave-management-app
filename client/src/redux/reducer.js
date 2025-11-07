const initialState = {
    user: null,
    token: null,
    leaves: [],
    stats: null,
    loading: false,
    error: null,
    message: null,
    pagination: {
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 0
    }
};

const reducer = (state = initialState, action) => {
    switch (action.type) {
        case 'SIGNUP':
            return {
                ...state,
                user: action.payload.user,
                token: action.payload.token
            };
        case 'SIGNUP_ERROR':
            console.log(action.payload, "action.payload")
            return {
                ...state,
                message: action.payload.message
            };
        case "LOGIN":
            return {
                ...state,
                user: action.payload.user,
                token: action.payload.token
            }
        case 'FETCH_LEAVES_SUCCESS':
            return {
                ...state,
                loading: false,
                leaves: action.payload
            }
        case 'FETCH_MY_LEAVES_SUCCESS':
            return {
                ...state,
                loading: false,
                leaves: action.payload
            }
        case 'FETCH_STATS_SUCCESS':
            return {
                ...state,
                loading: false,
                stats: action.payload
            }
        case 'CREATE_LEAVE_SUCCESS':
            return {
                ...state,
                loading: false,
                message: action.payload.message
            }
        case 'EDIT_LEAVE_SUCCESS':
            return {
                ...state,
                loading: false,
                message: action.payload.message
            }
        case 'CANCEL_LEAVE_SUCCESS':
            return {
                ...state,
                loading: false,
                message: action.payload.message
            }
        case 'UPDATE_LEAVE_STATUS_SUCCESS':
            return {
                ...state,
                loading: false,
                message: action.payload.message
            }
        case 'FILTER_LEAVES_SUCCESS':
            return {
                ...state,
                loading: false,
                leaves: action.payload
            }        
        default:
            return state;
    }
}

export default reducer;