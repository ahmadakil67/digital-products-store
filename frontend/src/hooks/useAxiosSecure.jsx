import React, { useContext, useEffect } from "react";
import axios from "axios";
import { AuthContext } from "../contexts/AuthContext";

const axiosSecure = axios.create({
  baseURL: "http://localhost:5000",
});

export default function useAxiosSecure() {
  const { user } = useContext(AuthContext);

  useEffect(() => {
    // add interceptor when user changes
    const interceptor = axiosSecure.interceptors.request.use(
      (config) => {
        if (user?.accessToken) {
          config.headers.Authorization = `Bearer ${user.accessToken}`;
        } else {
          // make sure we don't send "Bearer undefined"
          delete config.headers.Authorization;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // clean up on unmount/user change
    return () => {
      axiosSecure.interceptors.request.eject(interceptor);
    };
  }, [user]);

  return axiosSecure;
}
