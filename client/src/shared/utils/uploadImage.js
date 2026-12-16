import axios from "axios";

const CLOUDINARY_URL =
  import.meta.env.VITE_CLOUDINARY_URL ||
  "https://api.cloudinary.com/v1_1/duy9efu8j/image/upload";
const CLOUDINARY_PRESET =
  import.meta.env.VITE_CLOUDINARY_PRESET || "dynh9dt8";

export const uploadImage = async (file) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", CLOUDINARY_PRESET);

  const response = await axios.post(CLOUDINARY_URL, formData);
  return response.data.secure_url || response.data.url;
};
