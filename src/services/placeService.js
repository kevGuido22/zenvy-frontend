import { axiosInstance } from "../utils/api";

export const getPlaces = async () => {
  try {
    const response = await axiosInstance.get("/places");
    const data = response.data;
    return data;
  } catch (error) {
    console.error("Error fetching places:", error);
    throw error;
  }
};

export const getPlaceById = async (id) => {
    try{
        const response = await axiosInstance.get(`/places/${id}`)
        const data = response.data;
        return data;
    } catch(error){
        console.error("Error fetching place:", error);
        throw error;
    }
};

export const getReviewsByPlace = async (id) => {
    try{
        const response = await axiosInstance.get(`/places/${id}/reviews`);
        const data = response.data;
        return data;
    }catch(error){
        console.error("Error fetching reviews:", error);
        throw error;
    }
}
