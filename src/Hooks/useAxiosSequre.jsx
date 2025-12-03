import axios from "axios";
import React, { useEffect } from "react";
import useAuth from "./useAuth";
import { useNavigate } from "react-router";

const axiosSequre = axios.create({
  baseURL: "https://zap-shift-server-amber.vercel.app",
});
const useAxiosSequre = () => {
  const { user, logOut } = useAuth();
  const navigate = useNavigate();
  // intercept request
  useEffect(() => {
    const requestIntercepter = axiosSequre.interceptors.request.use(
      (config) => {
        config.headers.Authorization = `Bearer ${user?.accessToken}`;
        return config;
      }
    );

    // response interceptor
    const resInterceptor = axiosSequre.interceptors.response.use(
      (response) => {
        return response;
      },
      (error) => {
        console.log(error);

        const statusCode = error.response.status;

        if (statusCode === 401 || statusCode === 403) {
          logOut().then(() => {
            navigate("/login");
          });
        }
        return Promise.reject(error);
      }
    );

    return () => {
      axiosSequre.interceptors.request.eject(requestIntercepter);
      axiosSequre.interceptors.response.eject(resInterceptor);
    };
  }, [user, logOut, navigate]);

  return axiosSequre;
};

export default useAxiosSequre;
