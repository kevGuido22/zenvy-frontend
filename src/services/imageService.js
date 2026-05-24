import { axiosInstance } from "../utils/api";

export const uploadImage = async (reviewId, file) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("reviewId", reviewId);

  const response = await axiosInstance.post("/images/upload", formData);

  return response;
};
