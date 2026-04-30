type CloudinaryOptions = {
  width?: number;
  height?: number;
  quality?: number | "auto";
  fit?: "fill" | "limit" | "crop" | "scale" | "fit";
  format?: "auto" | string;
};

export function optimizeCloudinaryUrl(src: string, options: CloudinaryOptions) {
  if (!src.includes("res.cloudinary.com") || !src.includes("/upload/")) {
    return src;
  }

  const transforms = [
    options.format ? `f_${options.format}` : "f_auto",
    options.quality ? `q_${options.quality}` : "q_auto",
    options.width ? `w_${options.width}` : null,
    options.height ? `h_${options.height}` : null,
    options.fit ? `c_${options.fit}` : null,
  ].filter(Boolean);

  if (transforms.length === 0) {
    return src;
  }

  return src.replace("/upload/", `/upload/${transforms.join(",")}/`);
}
