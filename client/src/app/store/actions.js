import {
  fetchPublicGames,
  fetchGameDetail,
  fetchPlatforms,
  fetchGenres,
} from "../../features/games/services/gamesService";
import {
  fetchAdminGames,
  fetchAllUsers,
} from "../../features/admin/services/adminService";
import { showError } from "../../shared/utils/notifications";
import { getErrorMessage } from "../../shared/api/apiClient";

export const GET_GAMES = "GET_GAMES";
export const GET_ADMIN_GAMES = "GET_ADMIN_GAMES";
export const GET_DETAILS = "GET_DETAILS";
export const CLEAR_DETAILS = "CLEAR_DETAILS";
export const GET_PLATFORMS = "GET_PLATFORMS";
export const GET_GENRES = "GET_GENRES";
export const SET_FILTER = "SET_FILTER";
export const CHANGE_BG = "CHANGE_BG";
export const GET_ALL_USERS = "GET_ALL_USERS";

export const updateFilterObj = (filter) => ({
  type: SET_FILTER,
  payload: filter,
});

export const getGames = (filtersObj) => async (dispatch) => {
  try {
    const data = await fetchPublicGames(filtersObj);
    return dispatch({ type: GET_GAMES, payload: data });
  } catch (error) {
    showError(getErrorMessage(error));
  }
};

export const getAdminGames = (filtersObj = { page: 0, size: 18 }) => async (dispatch) => {
  try {
    const data = await fetchAdminGames(filtersObj);
    return dispatch({ type: GET_ADMIN_GAMES, payload: data });
  } catch (error) {
    showError(getErrorMessage(error));
  }
};

export const getDetails = (id) => async (dispatch) => {
  try {
    const data = await fetchGameDetail(id);
    return dispatch({ type: GET_DETAILS, payload: data });
  } catch (error) {
    showError(getErrorMessage(error));
  }
};

export const clearDetails = () => ({ type: CLEAR_DETAILS });

export const getPlatforms = () => async (dispatch) => {
  try {
    const data = await fetchPlatforms();
    return dispatch({ type: GET_PLATFORMS, payload: data });
  } catch (error) {
    showError(getErrorMessage(error));
  }
};

export const getGenres = () => async (dispatch) => {
  try {
    const data = await fetchGenres();
    return dispatch({ type: GET_GENRES, payload: data });
  } catch (error) {
    showError(getErrorMessage(error));
  }
};

export const changeBg = (data) => ({
  type: CHANGE_BG,
  payload: data,
});

export const getAllUsers = () => async (dispatch) => {
  try {
    const data = await fetchAllUsers();
    return dispatch({ type: GET_ALL_USERS, payload: data });
  } catch (error) {
    showError(getErrorMessage(error));
  }
};
