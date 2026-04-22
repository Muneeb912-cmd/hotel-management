import {
  SETTINGS_FETCH_ERROR,
  SETTINGS_FETCH_REQUEST,
  SETTINGS_FETCH_SUCCESS,
} from "../types/settingsTypes";

const initialState = {
  data: [],
  loading: false,
  error: null,
};

const settingsReducer = (state = initialState, action) => {
  switch (action.type) {
    case SETTINGS_FETCH_REQUEST:
      return { ...state, loading: true };
    case SETTINGS_FETCH_SUCCESS:
      return { ...state, loading: false, data: action.payload };
    case SETTINGS_FETCH_ERROR:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};

export default settingsReducer;
