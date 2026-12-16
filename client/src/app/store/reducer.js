import {
  GET_GAMES,
  GET_ADMIN_GAMES,
  GET_DETAILS,
  CLEAR_DETAILS,
  GET_PLATFORMS,
  GET_GENRES,
  SET_FILTER,
  CHANGE_BG,
  GET_ALL_USERS,
} from "./actions";

const initialState = {
  games: {},
  adminGames: {},
  detailGame: {},
  platforms: [],
  genres: [],
  filtersObj: {
    page: 0,
    platforms: "",
    genres: "",
    minPrice: -1,
    maxPrice: -1,
    name: "",
  },
  bgPage: "",
  allUsers: {},
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_GAMES:
      return { ...state, games: action.payload };

    case GET_ADMIN_GAMES:
      return { ...state, adminGames: action.payload };

    case GET_DETAILS:
      return { ...state, detailGame: action.payload };

    case CLEAR_DETAILS:
      return { ...state, detailGame: {} };

    case GET_PLATFORMS:
      return { ...state, platforms: action.payload };

    case GET_GENRES:
      return { ...state, genres: action.payload };

    case SET_FILTER:
      return {
        ...state,
        filtersObj: {
          ...state.filtersObj,
          ...action.payload,
        },
      };

    case CHANGE_BG:
      return { ...state, bgPage: action.payload };

    case GET_ALL_USERS:
      return { ...state, allUsers: action.payload };

    default:
      return state;
  }
};

export default reducer;
