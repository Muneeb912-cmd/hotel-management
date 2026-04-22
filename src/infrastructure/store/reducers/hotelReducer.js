import {
    HOTEL_FETCH_REQUEST,
    HOTEL_FETCH_SUCCESS,
    HOTEL_FETCH_ERROR,
  } from '../types/hotelTypes';
  
  const initialState = {
    data: [],
    loading: false,
    error: null,
  };
  
  const hotelReducer = (state = initialState, action) => {
    switch (action.type) {
      case HOTEL_FETCH_REQUEST:
        return { ...state, loading: true };
      case HOTEL_FETCH_SUCCESS:
        return { ...state, loading: false, data: action.payload };
      case HOTEL_FETCH_ERROR:
        return { ...state, loading: false, error: action.payload };
      default:
        return state;
    }
  };
  
  export default hotelReducer;
  