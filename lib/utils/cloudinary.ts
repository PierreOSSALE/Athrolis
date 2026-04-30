// lib/utils/cloudinary.ts
export const optimizeCloudinary = (url: string, width = 800) =>
  url.replace("/upload/", `/upload/w_${width},q_auto,f_auto/`);
