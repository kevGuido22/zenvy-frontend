import { axiosInstance } from "../utils/api";

export const createReview = async (reviewData) => {
  const response = await axiosInstance.post("/reviews", reviewData);
  return response;
};
