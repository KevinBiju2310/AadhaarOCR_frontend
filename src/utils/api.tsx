import axios from "axios";
import type { APIResponse, OCRResult, UploadedImages } from "../types";

const API_BASE_URL = import.meta.env.VITE_BASE_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
});

const processImages = async (
  images: UploadedImages
): Promise<APIResponse<OCRResult>> => {
  const formData = new FormData();
  if (images.frontImage) {
    formData.append("frontImage", images.frontImage);
  }
  if (images.backImage) {
    formData.append("backImage", images.backImage);
  }

  try {
    const response = await api.post<APIResponse<OCRResult>>(
      "/process-aadhaar",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("API Error", error);
    throw error;
  }
};

export default processImages;
