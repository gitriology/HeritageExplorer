export const uploadImageToCloudinary = async (uri) => {
  try {
    const data = new FormData();
    data.append("file", {
      uri,
      type: "image/jpeg",
      name: "upload.jpg",
    });
    data.append("upload_preset", "heritage_explorer");

    const res = await fetch("https://api.cloudinary.com/v1_1/dxeo9xwtr/image/upload", {
      method: "POST",
      body: data,
    });

    const json = await res.json();
    return json.secure_url; // Cloudinary image URL
  } catch (error) {
    console.log("Cloudinary upload error:", error);
    return null;
  }
};
