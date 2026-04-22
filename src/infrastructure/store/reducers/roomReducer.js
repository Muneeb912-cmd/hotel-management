import {
    ROOM_FETCH_REQUEST,
    ROOM_FETCH_SUCCESS,
    ROOM_FETCH_ERROR,
  } from '../types/roomTypes';
  
  const initialState = {
    data: [],
    loading: false,
    error: null,
  };
  
  const roomReducer = (state = initialState, action) => {
    switch (action.type) {
      case ROOM_FETCH_REQUEST:
        return { ...state, loading: true };
      case ROOM_FETCH_SUCCESS:
        return { ...state, loading: false, data: action.payload };
      case ROOM_FETCH_ERROR:
        return { ...state, loading: false, error: action.payload };
      default:
        return state;
    }
  };
  
  export default roomReducer;
  