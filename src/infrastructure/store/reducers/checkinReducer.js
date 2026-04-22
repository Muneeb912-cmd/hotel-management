import {
    CHECKIN_FETCH_ERROR,
    CHECKIN_FETCH_REQUEST,
    CHECKIN_FETCH_SUCCESS
  } from '../types/checkinTypes';
  
  const initialState = {
    data: [],
    loading: false,
    error: null,
  };
  
  const checkinReducer = (state = initialState, action) => {
    switch (action.type) {
      case CHECKIN_FETCH_REQUEST:
        return { ...state, loading: true };
      case CHECKIN_FETCH_SUCCESS:
        return { ...state, loading: false, data: action.payload };
      case CHECKIN_FETCH_ERROR:
        return { ...state, loading: false, error: action.payload };
      default:
        return state;
    }
  };
  
  export default checkinReducer;
  