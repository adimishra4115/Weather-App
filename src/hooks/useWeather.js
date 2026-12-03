import { useCallback, useReducer, useRef } from "react";
import { getWeather } from "../utils/api.js";

const initialState = { status: "idle", data: null, error: null, city: null };

function reducer(state, action) {
  switch (action.type) {
    case "FETCH_START":
      return { status: "loading", data: null, error: null, city: action.city };
    case "FETCH_SUCCESS":
      return { status: "success", data: action.data, error: null, city: action.city };
    case "FETCH_ERROR":
      return { status: "error", data: null, error: action.error, city: action.city };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

export default function useWeather() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const requestId = useRef(0);

  const fetchWeather = useCallback(async (city) => {
    const id = ++requestId.current;
    dispatch({ type: "FETCH_START", city });
    try {
      const data = await getWeather(city.latitude, city.longitude);
      if (id === requestId.current) {
        dispatch({ type: "FETCH_SUCCESS", data, city });
      }
    } catch (error) {
      if (id === requestId.current) {
        dispatch({
          type: "FETCH_ERROR",
          error: error.message || "Could not reach the weather service. Check your internet connection.",
          city,
        });
      }
    }
  }, []);

  const reset = useCallback(() => {
    requestId.current += 1;
    dispatch({ type: "RESET" });
  }, []);

  return { ...state, fetchWeather, reset };
}
