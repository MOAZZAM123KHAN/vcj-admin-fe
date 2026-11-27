/**
 * Cloudinary unsigned upload utility
 * Uploads images directly to Cloudinary using upload preset
 */

const CLOUDINARY_CLOUD_NAME =
  process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "y5c5cqj8";
const CLOUDINARY_UPLOAD_PRESET =
  process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || "vcj_unsigned";

/**
 * Upload a File object to Cloudinary
 * @param file - File to upload
 * @returns Promise<string> - Secure URL of uploaded image
 */
export const uploadImage = async (file: File): Promise<string> => {
  if (!file) {
    throw new Error("No file provided for upload");
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
    {
      method: "POST",
      body: formData,
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    console.error("Cloudinary upload failed:", errorData);
    throw new Error(
      errorData?.error?.message || `Cloudinary upload failed with status ${response.status}`
    );
  }

  const data = await response.json();
  return data.secure_url;
};

/**
 * Upload image from URI / base64 / remote URL to Cloudinary
 * @param uri - Image URI or URL
 * @returns Promise<string> - Secure URL of uploaded image
 */
export const uploadImageFromUri = async (uri: string): Promise<string> => {
  if (!uri) {
    throw new Error("No URI provided for upload");
  }

  const formData = new FormData();
  formData.append("file", uri);
  formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
    {
      method: "POST",
      body: formData,
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    console.error("Cloudinary upload failed:", errorData);
    throw new Error(
      errorData?.error?.message || `Cloudinary upload failed with status ${response.status}`
    );
  }

  const data = await response.json();
  return data.secure_url;
};
