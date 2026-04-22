import {
  CHECKOUT_FETCH_ERROR,
  CHECKOUT_FETCH_SUCCESS,
  CHECKOUT_FETCH_REQUEST,
} from "../types/checkoutTypes";

const initialState = {
  data: [],
  loading: false,
  error: null,
};

const checkoutReducer = (state = initialState, action) => {
  switch (action.type) {
    case CHECKOUT_FETCH_REQUEST:
      return { ...state, loading: true };
    case CHECKOUT_FETCH_SUCCESS:
      return { ...state, loading: false, data: action.payload };
    case CHECKOUT_FETCH_ERROR:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};

export default checkoutReducer;
