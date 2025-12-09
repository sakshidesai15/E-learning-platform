import axios from "axios";

import {
  actionLoginError,
  actionLoginLoading,
  actionLoginSuccess,
  actionsignUpLoading,
  actionsingUpError,
  actionsingUpSuccess,
} from "./actionType";

let baseURL = "https://elearning-platform-using-mern-j5py.vercel.app/";

// ------------------------
// LOGIN
// ------------------------
export const loginFetch = (value) => (dispatch) => {
  dispatch(actionLoginLoading());
  return axios
    .post(`${baseURL}users/login`, value)
    .then((res) => {
      // save token + user to localStorage
      writeLocalStorage("token", res.data.token);
      writeLocalStorage("user", res.data.user);

      dispatch(actionLoginSuccess(res.data));
    })
    .catch((err) => {
      dispatch(actionLoginError(err.message));
      console.log(err);
    });
};

// ------------------------
// SIGNUP
// ------------------------
export const signUpFetch = (value) => (dispatch) => {
  dispatch(actionsignUpLoading());
  return axios
    .post(`${baseURL}users/register`, value)
    .then((res) => {
      dispatch(actionsingUpSuccess());
    })
    .catch((err) => {
      dispatch(actionsingUpError(err.response?.data.msg));
      console.log(err);
    });
};

// ------------------------
// CAPITALIZE FUNCTION
// ------------------------
export function capitalizeFirstLetter(string) {
  const words = string?.split(" ");
  const capitalizedWords = words?.map(
    (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
  );
  return capitalizedWords?.join(" ");
}

// ------------------------
// WRITE LOCAL STORAGE
// ------------------------
export function writeLocalStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

// ------------------------
// LOGOUT (NEW + WORKING)
// ------------------------
export const logoutUser = () => (dispatch) => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  dispatch({
    type: "USER_LOGOUT",
  });
};
