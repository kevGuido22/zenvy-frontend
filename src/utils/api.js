import axios from "axios";

const apiUrl = import.meta.env.VITE_BASE_URL;

export const axiosInstance = axios.create({
  baseURL: apiUrl,
  timeout: 5000,
  withCredentials: true,
});

const refreshClient = axios.create({
  baseURL: apiUrl,
  timeout: 5000,
  withCredentials: true,
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach(prom => {
    if (error) prom.reject(error);
    else prom.resolve(token);
  });

  failedQueue = [];
};

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then((token) => {
          originalRequest.headers["Authorization"] = "Bearer " + token;
          return axiosInstance(originalRequest);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const res = await refreshClient.post("/auth/refresh");

        const newToken = res.data.token;

        localStorage.setItem("token", newToken);

        axiosInstance.defaults.headers["Authorization"] = "Bearer " + newToken;

        processQueue(null, newToken);

        return axiosInstance(originalRequest);

      } catch (err) {
        processQueue(err, null);

        localStorage.removeItem("token");
        window.location.href = "/login";

        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);
