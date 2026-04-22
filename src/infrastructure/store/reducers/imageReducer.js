import {
  IMAGE_FETCH_ERROR,
  IMAGE_FETCH_REQUEST,
  IMAGE_FETCH_SUCCESS,
} from "../types/imageTypes";

const initialState = {
  data: [],
  loading: false,
  error: null,
};

const imageReducer = (state = initialState, action) => {
  switch (action.type) {
    case IMAGE_FETCH_REQUEST:
      return { ...state, loading: true };
    case IMAGE_FETCH_SUCCESS:
      return { ...state, loading: false, data: action.payload };
    case IMAGE_FETCH_ERROR:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};

export default imageReducer;
